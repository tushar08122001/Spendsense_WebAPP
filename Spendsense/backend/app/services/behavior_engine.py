from datetime import datetime, timedelta

def classify_expense(expense, db):
    score = 0
    is_impulsive = 0
    is_avoidable = 0

    now = expense.created_at

    # 1️⃣ Late night spending (9PM - 6AM)
    if now.hour >= 21 or now.hour <= 6:
        score += 30

    # 2️⃣ Weekend spending
    if now.weekday() >= 5:  # 5 = Saturday, 6 = Sunday
        score += 15

    # 3️⃣ No note provided
    if not expense.note:
        score += 10

    # 4️⃣ Repeat within 24 hours
    yesterday = now - timedelta(hours=24)
    recent_count = db.query(type(expense)).filter(
        type(expense).created_at >= yesterday
    ).count()

    if recent_count >= 2:
        score += 20

    # Final classification
    if score >= 40:
        is_impulsive = 1

    if score >= 30:
        is_avoidable = 1

    return {
        "score": score,
        "is_impulsive": is_impulsive,
        "is_avoidable": is_avoidable
    }
