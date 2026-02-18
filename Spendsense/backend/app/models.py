from sqlalchemy import Column, Integer, Float, String, DateTime
from datetime import datetime
from .database import Base

class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    amount = Column(Float, nullable=False)
    note = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Behavior fields (we'll use later)
    is_impulsive = Column(Integer, default=0)
    is_avoidable = Column(Integer, default=0)
    impulse_score = Column(Integer, default=0)
