from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime
from .. import models, database
from ..services.mood_engine import calculate_monthly_impulse, determine_mood
from ..services.insight_engine import detect_top_leak, generate_insights
from ..services.challenge_engine import generate_challenge
from ..schema.dashboard import DashboardSummary
from ..core.dependencies import get_db

router = APIRouter(prefix="/dashboard")


@router.get("/summary", response_model=DashboardSummary)
def dashboard_summary(db: Session = Depends(get_db)):
    from datetime import datetime

    now = datetime.utcnow()
    start_of_month = datetime(now.year, now.month, 1)

    expenses = (
        db.query(models.Expense)
        .filter(models.Expense.created_at >= start_of_month)
        .all()
    )

    total_spent = sum(e.amount for e in expenses)
    total_transactions = len(expenses)

    avg_impulse_score = calculate_monthly_impulse(expenses)

    impulse_transactions = sum(1 for e in expenses if e.is_impulsive == 1)

    impulse_percentage = (
        round((impulse_transactions / total_transactions) * 100, 2)
        if total_transactions > 0 else 0
    )

    mood = determine_mood(avg_impulse_score)

    top_leak = detect_top_leak(expenses)

    challenge = generate_challenge(top_leak)

    insights = generate_insights(expenses, avg_impulse_score, impulse_percentage)

    return {
        "total_spent": total_spent,
        "total_transactions": total_transactions,
        "avg_impulse_score": avg_impulse_score,
        "impulse_percentage": impulse_percentage,
        "money_mood": mood,
        "top_leak": top_leak,
        "challenge": challenge,
        "insights": insights
    }
