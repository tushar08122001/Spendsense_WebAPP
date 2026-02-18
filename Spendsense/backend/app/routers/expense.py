from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import models, schemas, database
from datetime import datetime
from ..services.behavior_engine import classify_expense
from ..core.dependencies import get_db

router = APIRouter()


@router.post("/expense", response_model=schemas.ExpenseResponse)
def create_expense(expense: schemas.ExpenseCreate, db: Session = Depends(get_db)):
    db_expense = models.Expense(
        amount=expense.amount,
        note=expense.note,
        created_at=datetime.utcnow()
    )

    db.add(db_expense)
    db.commit()
    db.refresh(db_expense)

    # Run behavior classification
    result = classify_expense(db_expense, db)

    db_expense.impulse_score = result["score"]
    db_expense.is_impulsive = result["is_impulsive"]
    db_expense.is_avoidable = result["is_avoidable"]

    db.commit()
    db.refresh(db_expense)

    return db_expense

@router.get("/expenses", response_model=list[schemas.ExpenseResponse])
def get_expenses(db: Session = Depends(get_db)):
    expenses = db.query(models.Expense).order_by(models.Expense.created_at.desc()).all()
    return expenses

@router.get("/expenses/month")
def get_current_month_expenses(db: Session = Depends(get_db)):
    now = datetime.utcnow()
    start_of_month = datetime(now.year, now.month, 1)

    expenses = (
        db.query(models.Expense)
        .filter(models.Expense.created_at >= start_of_month)
        .all()
    )

    return expenses
