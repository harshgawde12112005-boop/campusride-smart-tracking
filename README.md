# CampusRide - CDGI Smart Campus Transit Portal

Smart live bus tracking, real-time arrival alerts, and geofenced safe transit system for **Chameli Devi Group of Institutions (CDGI), Indore**.

## Features
- **Theme Matching**: Custom-tailored to CDGI's signature emerald teal (`#005A50`) and architectural amber-orange (`#F26A21`).
- **CDGI Gate Showcase**: Integrated high-definition CDGI Main Gate entrance visual with live radar alerts.
- **Role-based Authentication**: Fast switching and 1-click demos for **Students**, **Faculty/Staff**, and **Bus Drivers**.
- **Interactive Proximity Alerts**: Real-time notifications when a bus is 100m away or 2 minutes from the campus gate.
- **Interactive Route Map**: Live route loops (Route A, Route B) connecting the City, CDGI Main Gate, Hostels, and KDG Academic Block.
- **Pure React.js**: 100% React components with zero physical HTML files.

## Running Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Machine Learning ETA Service

Place `cdgi_bus_eta_delay_training_dataset.csv` in `ml_service/data/`, then run these commands from the repository root:

```bash
python -m pip install -r ml_service/requirements.txt
python ml_service/train.py
python -m uvicorn ml_service.app:app --reload
```

The API is available at `http://127.0.0.1:8000`. Check `GET /health` or send a prediction request to `POST /predict`. Training saves the models, encoded feature columns, and categorical levels used for consistent inference in `ml_service/models/`.
