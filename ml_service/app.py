"""FastAPI endpoints for bus ETA and delay predictions."""

from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Literal, Union

import joblib
import pandas as pd
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.ensemble import RandomForestRegressor


SERVICE_DIR = Path(__file__).resolve().parent
MODELS_DIR = SERVICE_DIR / "models"


class PredictionInput(BaseModel):
    route_id: Union[str, int]
    shift: str
    current_stop_sequence: int
    target_stop_sequence: int
    time_of_day_category: str
    day_of_week: str
    distance_to_target_km: float
    current_speed_kmph: float
    historical_avg_time_mins: float
    traffic_level: Any
    stops_remaining_count: int
    weather_condition: str
    dwell_time_at_last_stop_mins: float
    previous_stop_delay_mins: float
    special_event_flag: int


class PredictionOutput(BaseModel):
    predicted_eta_minutes: float
    predicted_delay_minutes: float
    status: Literal["On Time", "Slightly Delayed", "Delayed"]


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load the trained artifacts once when the service starts."""
    artifact_paths = {
        "eta_model": MODELS_DIR / "eta_model.pkl",
        "delay_model": MODELS_DIR / "delay_model.pkl",
        "model_columns": MODELS_DIR / "model_columns.pkl",
        "model_categories": MODELS_DIR / "model_categories.pkl",
    }
    missing = [str(path) for path in artifact_paths.values() if not path.is_file()]
    if missing:
        raise RuntimeError(
            "Model artifacts are missing: "
            + ", ".join(missing)
            + ". Run `python ml_service/train.py` first."
        )

    app.state.eta_model = joblib.load(artifact_paths["eta_model"])
    app.state.delay_model = joblib.load(artifact_paths["delay_model"])
    app.state.model_columns = joblib.load(artifact_paths["model_columns"])
    app.state.model_categories = joblib.load(artifact_paths["model_categories"])
    yield


app = FastAPI(
    title="CampusRide ETA and Delay Prediction API",
    description="Predict bus arrival times and delays from current trip conditions.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "healthy"}


@app.post("/predict", response_model=PredictionOutput)
def predict(payload: PredictionInput, request: Request) -> PredictionOutput:
    eta_model: RandomForestRegressor = request.app.state.eta_model
    delay_model: RandomForestRegressor = request.app.state.delay_model
    model_columns: list[str] = request.app.state.model_columns
    model_categories: dict[str, list[Any]] = request.app.state.model_categories

    input_frame = pd.DataFrame([payload.model_dump()])
    for column, categories in model_categories.items():
        input_frame[column] = pd.Categorical(
            input_frame[column], categories=categories
        )
    encoded_features = pd.get_dummies(input_frame, drop_first=True)
    encoded_features = encoded_features.reindex(columns=model_columns, fill_value=0)

    predicted_eta = float(eta_model.predict(encoded_features)[0])
    predicted_delay = float(delay_model.predict(encoded_features)[0])

    if predicted_delay <= 3:
        status = "On Time"
    elif predicted_delay <= 8:
        status = "Slightly Delayed"
    else:
        status = "Delayed"

    return PredictionOutput(
        predicted_eta_minutes=round(predicted_eta, 2),
        predicted_delay_minutes=round(predicted_delay, 2),
        status=status,
    )
