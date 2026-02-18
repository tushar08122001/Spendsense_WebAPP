function MoodIndicator({ mood, score }) {
  const getMoodEmoji = (moodName) => {
    const moodMap = {
      "Very Happy": "😄",
      "Happy": "🙂",
      "Neutral": "😐",
      "Concerned": "😟",
      "Alarmed": "😱",
    };
    return moodMap[moodName] || "🤔";
  };

  const getMoodColor = (moodName) => {
    const colorMap = {
      "Very Happy": "#10b981",
      "Happy": "#84cc16",
      "Neutral": "#f59e0b",
      "Concerned": "#ef8346",
      "Alarmed": "#ef4444",
    };
    return colorMap[moodName] || "#64748b";
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Your Money Mood</h3>
      <div style={styles.moodDisplay}>
        <div style={styles.emoji}>{getMoodEmoji(mood)}</div>
        <div style={styles.moodInfo}>
          <p
            style={{
              ...styles.moodName,
              color: getMoodColor(mood),
            }}
          >
            {mood}
          </p>
          <div style={styles.scoreBar}>
            <div
              style={{
                ...styles.scoreProgress,
                width: `${(score / 10) * 100}%`,
                backgroundColor: getMoodColor(mood),
              }}
            />
          </div>
          <p style={styles.scoreText}>Impulse Score: {score.toFixed(1)}/10</p>
        </div>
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
  moodDisplay: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
  },
  emoji: {
    fontSize: "64px",
    textAlign: "center",
  },
  moodInfo: {
    flex: 1,
  },
  moodName: {
    fontSize: "24px",
    fontWeight: "bold",
    margin: "0 0 12px 0",
  },
  scoreBar: {
    width: "100%",
    height: "8px",
    backgroundColor: "#e2e8f0",
    borderRadius: "4px",
    overflow: "hidden",
    marginBottom: "8px",
  },
  scoreProgress: {
    height: "100%",
    borderRadius: "4px",
    transition: "width 0.3s ease",
  },
  scoreText: {
    fontSize: "13px",
    color: "#64748b",
    margin: 0,
  },
};

export default MoodIndicator;
