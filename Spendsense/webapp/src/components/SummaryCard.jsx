function SummaryCard({ title, value, subtitle, icon }) {
  return (
    <div style={styles.card}>
      <div style={styles.iconContainer}>{icon}</div>
      <div style={styles.content}>
        <p style={styles.title}>{title}</p>
        <p style={styles.value}>{value}</p>
        {subtitle && <p style={styles.subtitle}>{subtitle}</p>}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
  },
  iconContainer: {
    fontSize: "32px",
    minWidth: "40px",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: "13px",
    color: "#64748b",
    fontWeight: "600",
    margin: "0 0 8px 0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  value: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#0f172a",
    margin: "0",
  },
  subtitle: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: "4px 0 0 0",
  },
};

export default SummaryCard;
