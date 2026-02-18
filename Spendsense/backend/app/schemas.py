from pydantic import BaseModel
from datetime import datetime

class ExpenseCreate(BaseModel):
    amount: float
    note: str | None = None

class ExpenseResponse(BaseModel):
    id: int
    amount: float
    note: str | None
    created_at: datetime
    impulse_score: int
    is_impulsive: int
    is_avoidable: int

    class Config:
        from_attributes = True
