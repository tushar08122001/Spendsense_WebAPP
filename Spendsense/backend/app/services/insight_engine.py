def detect_top_leak(expenses):
    if not expenses:
        return None

    # Filter impulsive + avoidable expenses
    risky_expenses = [
        e for e in expenses
        if e.is_impulsive == 1 and e.is_avoidable == 1
    ]

    if not risky_expenses:
        return None

    total_leak_amount = sum(e.amount for e in risky_expenses)
    frequency = len(risky_expenses)

    leak_text = f"${round(total_leak_amount, 2)} ({frequency} transactions)"
    return leak_text


def generate_insights(expenses, avg_score, impulse_percentage):
    insights = []

    if not expenses:
        return ["Start tracking to understand your money behavior."]

    # Warning insight
    if impulse_percentage > 50:
        insights.append("More than half your spending is impulsive. That’s risky.")
    elif impulse_percentage > 30:
        insights.append("Impulse spending is noticeable. Keep an eye on it.")

    # Praise insight
    if avg_score < 35:
        insights.append("You’re showing strong control this month 👏")

    # Spending frequency insight
    if len(expenses) > 20:
        insights.append("Frequent small expenses may be silently leaking money.")

    # Fallback
    if not insights:
        insights.append("Your spending behavior is relatively stable.")

    return insights[:3]  # max 3 insights
