import { Link } from "react-router-dom";

function Hero() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>Take Control of Your Spending</h1>
        <p style={styles.subtitle}>
          SpendSense helps you track expenses, identify spending patterns, and make smarter financial decisions with AI-powered insights.
        </p>
        <div style={styles.features}>
          <div style={styles.feature}>✅ Track expenses instantly</div>
          <div style={styles.feature}>📊 Get personalized insights</div>
          <div style={styles.feature}>🎯 Challenge impulsive spending</div>
        </div>
        <Link to="/dashboard" style={styles.button}>
          Start Tracking Now
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    color: "white",
    padding: "120px 40px",
    textAlign: "center",
    minHeight: "calc(100vh - 80px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  content: {
    maxWidth: "600px"
  },
  title: {
    fontSize: "48px",
    fontWeight: "bold",
    marginBottom: "20px",
    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },
  subtitle: {
    fontSize: "18px",
    color: "#cbd5e1",
    marginBottom: "40px",
    lineHeight: "1.6"
  },
  features: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "40px"
  },
  feature: {
    fontSize: "16px",
    color: "#cbd5e1"
  },
  button: {
    display: "inline-block",
    padding: "14px 40px",
    fontSize: "16px",
    fontWeight: "bold",
    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    textDecoration: "none",
    transition: "transform 0.3s, box-shadow 0.3s"
  }
};

export default Hero;
