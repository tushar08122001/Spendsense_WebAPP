function InsightCard({ insights }) {
  if (!insights || insights.length === 0) {
    return (
      <div style={styles.container}>
        <h3 style={styles.title}>💡 AI Insights</h3>
        <p style={styles.empty}>No insights available yet. Keep tracking!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>💡 AI Insights</h3>
      <div style={styles.insightsList}>
        {insights.map((insight, index) => (
          <div key={index} style={styles.insight}>
            <span style={styles.bullet}>•</span>
            <p style={styles.text}>{insight}</p>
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
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#0f172a",
    margin: "0 0 20px 0",
  },
  insightsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  insight: {
    display: "flex",
    gap: "12px",
    padding: "12px",
    backgroundColor: "#f8fafc",
    borderRadius: "8px",
    borderLeft: "3px solid #3b82f6",
  },
  bullet: {
    fontSize: "18px",
    color: "#3b82f6",
    fontWeight: "bold",
    minWidth: "20px",
  },
  text: {
    fontSize: "14px",
    color: "#475569",
    margin: 0,
    lineHeight: "1.5",
  },
  empty: {
    fontSize: "14px",
    color: "#94a3b8",
    fontStyle: "italic",
  },
};

export default InsightCard;
