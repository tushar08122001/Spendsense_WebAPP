function ChallengeCard({ topLeak, challenge }) {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>🎯 Challenge Yourself</h3>
      <div style={styles.content}>
        <div style={styles.leakSection}>
          <p style={styles.leakLabel}>Your Top Spending Area</p>
          <p style={styles.leakValue}>{topLeak || "No data yet"}</p>
        </div>
        <div style={styles.challengeSection}>
          <p style={styles.challengeLabel}>This Week's Challenge</p>
          <p style={styles.challengeText}>{challenge || "No active challenge"}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
    border: "1px solid #fcd34d",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#92400e",
    margin: "0 0 20px 0",
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  leakSection: {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    padding: "14px",
    borderRadius: "8px",
  },
  leakLabel: {
    fontSize: "12px",
    color: "#92400e",
    fontWeight: "600",
    margin: "0 0 6px 0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  leakValue: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#78350f",
    margin: 0,
  },
  challengeSection: {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    padding: "14px",
    borderRadius: "8px",
  },
  challengeLabel: {
    fontSize: "12px",
    color: "#92400e",
    fontWeight: "600",
    margin: "0 0 6px 0",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  challengeText: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#78350f",
    margin: 0,
    lineHeight: "1.5",
  },
};

export default ChallengeCard;
