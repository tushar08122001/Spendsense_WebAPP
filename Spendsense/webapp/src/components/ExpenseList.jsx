function ExpenseList({ expenses }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const getImpulseColor = (isImpulsive) => {
    return isImpulsive ? "#ef4444" : "#10b981";
  };

  const getImpulseLabel = (isImpulsive) => {
    return isImpulsive ? "Impulsive 🚨" : "Planned ✅";
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>No expenses yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Recent Expenses</h2>
      <div style={styles.listContainer}>
        {expenses.map((expense) => (
          <div key={expense.id} style={styles.expenseItem}>
            <div style={styles.leftContent}>
              <p style={styles.note}>{expense.note}</p>
              <p style={styles.date}>{formatDate(expense.created_at)}</p>
            </div>
            <div style={styles.rightContent}>
              <div style={styles.amountAndImpulse}>
                <p style={styles.amount}>{formatAmount(expense.amount)}</p>
                <div
                  style={{
                    ...styles.impulseTag,
                    backgroundColor: getImpulseColor(expense.is_impulsive),
                  }}
                >
                  {getImpulseLabel(expense.is_impulsive)}
                </div>
              </div>
              {expense.impulse_score && (
                <p style={styles.score}>
                  Score: {expense.impulse_score.toFixed(1)}/10
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  title: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: "20px",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  expenseItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    transition: "background-color 0.2s",
  },
  leftContent: {
    flex: 1,
  },
  note: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#0f172a",
    margin: "0 0 4px 0",
  },
  date: {
    fontSize: "13px",
    color: "#94a3b8",
    margin: 0,
  },
  rightContent: {
    textAlign: "right",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    alignItems: "flex-end",
  },
  amountAndImpulse: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  amount: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#0f172a",
    margin: 0,
  },
  impulseTag: {
    padding: "4px 12px",
    fontSize: "12px",
    fontWeight: "600",
    color: "white",
    borderRadius: "6px",
  },
  score: {
    fontSize: "12px",
    color: "#64748b",
    margin: 0,
  },
  emptyState: {
    padding: "60px 20px",
    textAlign: "center",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
  },
  emptyText: {
    fontSize: "16px",
    color: "#94a3b8",
  },
};

export default ExpenseList;
