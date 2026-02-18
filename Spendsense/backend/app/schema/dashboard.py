from pydantic import BaseModel
from typing import Optional


class DashboardSummary(BaseModel):
    total_spent: float
    total_transactions: int
    avg_impulse_score: float
    impulse_percentage: float
    money_mood: str
    top_leak: Optional[str]
    challenge: Optional[str]
    insights: list[str]
