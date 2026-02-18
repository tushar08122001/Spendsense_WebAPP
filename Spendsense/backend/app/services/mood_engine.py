def calculate_monthly_impulse(expenses):
    if not expenses:
        return 0

    total_score = sum(e.impulse_score for e in expenses)
    avg_score = total_score / len(expenses)

    return round(avg_score, 2)


def determine_mood(avg_score):
    if avg_score <= 25:
        return "Very Happy"
    elif avg_score <= 50:
        return "Happy"
    elif avg_score <= 70:
        return "Neutral"
    elif avg_score <= 85:
        return "Concerned"
    else:
        return "Alarmed"
