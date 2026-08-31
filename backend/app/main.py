"""
ApexIQ Strategy Engine — FastAPI skeleton.

This process is NOT wired to the Next.js app in the current stage.
The frontend uses a TypeScript heuristic engine via services/*.

When models exist, point NEXT_PUBLIC_AI_BACKEND_URL at this server and
replace the TODO bodies with real inference.

BEST ACTION = maximize competitive gain
              while respecting finite energy
              and future race requirements.
"""

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="ApexIQ Strategy Engine", version="0.1.0")


class EnergyPredictRequest(BaseModel):
    remaining_laps: int
    current_energy_pct: float
    deployment_mode: str


class OvertakePredictRequest(BaseModel):
    gap_s: float
    closing_speed_kph: float
    energy_reserve_pct: float
    track_progress: float


class StrategyOptimizeRequest(BaseModel):
    energy: EnergyPredictRequest
    overtake: OvertakePredictRequest
    race_phase: str
    remaining_laps: int


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "engine": "unwired"}


@app.post("/v1/energy/predict")
def predict_energy(_body: EnergyPredictRequest) -> None:
    # TODO: Energy Prediction Model — consumption over future track segments.
    raise NotImplementedError("Connect energy prediction model")


@app.post("/v1/overtake/predict")
def predict_overtake(_body: OvertakePredictRequest) -> None:
    # TODO: Overtake Prediction Model — probability of a successful pass.
    raise NotImplementedError("Connect overtake prediction model")


@app.post("/v1/strategy/optimize")
def optimize_strategy(_body: StrategyOptimizeRequest) -> None:
    # TODO: Strategy Optimization Engine — ATTACK | CONSERVE | DEFEND | HOLD
    raise NotImplementedError("Connect strategy optimization engine")
