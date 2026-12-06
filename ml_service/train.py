"""Train the ETA and delay prediction models from the supplied CSV dataset."""

from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split


SERVICE_DIR = Path(__file__).resolve().parent
DATASET_PATH = SERVICE_DIR / "data" / "cdgi_bus_eta_delay_training_dataset.csv"
MODELS_DIR = SERVICE_DIR / "models"

FEATURE_COLUMNS = [
    "route_id",
    "shift",
    "current_stop_sequence",
    "target_stop_sequence",
    "time_of_day_category",
    "day_of_week",
    "distance_to_target_km",
    "current_speed_kmph",
    "historical_avg_time_mins",
    "traffic_level",
    "stops_remaining_count",
    "weather_condition",
    "dwell_time_at_last_stop_mins",
    "previous_stop_delay_mins",
    "special_event_flag",
]
TARGET_COLUMNS = ["actual_eta_minutes", "delay_minutes"]
DROP_COLUMNS = ["target_stop_name", "scheduled_arrival_time"]
CATEGORICAL_COLUMNS = [
    "shift",
    "time_of_day_category",
    "day_of_week",
    "weather_condition",
]


def load_training_data() -> tuple[
    pd.DataFrame, pd.Series, pd.Series, dict[str, list[object]]
]:
    """Load and validate the dataset, returning encoded features and targets."""
    if not DATASET_PATH.is_file():
        raise FileNotFoundError(
            f"Training dataset not found: {DATASET_PATH}. "
            "Place cdgi_bus_eta_delay_training_dataset.csv in ml_service/data/."
        )

    dataset = pd.read_csv(DATASET_PATH)
    required_columns = FEATURE_COLUMNS + TARGET_COLUMNS + DROP_COLUMNS
    missing_columns = sorted(set(required_columns) - set(dataset.columns))
    if missing_columns:
        raise ValueError(
            "Training dataset is missing required columns: "
            + ", ".join(missing_columns)
        )

    dataset = dataset.drop(columns=DROP_COLUMNS)
    raw_features = dataset[FEATURE_COLUMNS].copy()
    raw_features[CATEGORICAL_COLUMNS] = raw_features[CATEGORICAL_COLUMNS].astype(
        "category"
    )
    object_columns = raw_features.select_dtypes(include=["object"]).columns
    raw_features[object_columns] = raw_features[object_columns].astype("category")
    category_levels = {
        column: list(raw_features[column].cat.categories)
        for column in raw_features.select_dtypes(include=["category"]).columns
    }
    features = pd.get_dummies(raw_features, drop_first=True)
    return (
        features,
        dataset["actual_eta_minutes"],
        dataset["delay_minutes"],
        category_levels,
    )


def evaluate_model(
    model: RandomForestRegressor,
    X_train: pd.DataFrame,
    X_test: pd.DataFrame,
    y_train: pd.Series,
    y_test: pd.Series,
    model_name: str,
) -> None:
    """Print train/test R-squared and test-set error metrics for a fitted model."""
    train_r2 = r2_score(y_train, model.predict(X_train))
    test_predictions = model.predict(X_test)
    test_r2 = r2_score(y_test, test_predictions)
    mae = mean_absolute_error(y_test, test_predictions)
    rmse = np.sqrt(mean_squared_error(y_test, test_predictions))

    print(f"\n{model_name} performance")
    print(f"Train R^2: {train_r2:.4f}")
    print(f"Test R^2:  {test_r2:.4f}")
    print(f"MAE:       {mae:.4f}")
    print(f"RMSE:      {rmse:.4f}")


def main() -> None:
    features, eta_target, delay_target, category_levels = load_training_data()
    (
        X_train,
        X_test,
        eta_train,
        eta_test,
        delay_train,
        delay_test,
    ) = train_test_split(
        features,
        eta_target,
        delay_target,
        test_size=0.2,
        random_state=42,
    )

    model_options = {
        "n_estimators": 100,
        "max_depth": 14,
        "random_state": 42,
        "n_jobs": -1,
    }
    eta_model = RandomForestRegressor(**model_options)
    delay_model = RandomForestRegressor(**model_options)

    eta_model.fit(X_train, eta_train)
    delay_model.fit(X_train, delay_train)

    evaluate_model(eta_model, X_train, X_test, eta_train, eta_test, "ETA model")
    evaluate_model(
        delay_model, X_train, X_test, delay_train, delay_test, "Delay model"
    )

    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(eta_model, MODELS_DIR / "eta_model.pkl")
    joblib.dump(delay_model, MODELS_DIR / "delay_model.pkl")
    joblib.dump(list(features.columns), MODELS_DIR / "model_columns.pkl")
    joblib.dump(category_levels, MODELS_DIR / "model_categories.pkl")
    print(f"\nSaved trained models and feature columns to {MODELS_DIR}")


if __name__ == "__main__":
    main()
