import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCard from "../components/SummaryCard";
import MoodIndicator from "../components/MoodIndicator";
import ChallengeCard from "../components/ChallengeCard";
import InsightCard from "../components/InsightCard";
import { getExpenses, getDashboardSummary } from "../services/api";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");
      const [expensesData, summaryData] = await Promise.all([
        getExpenses(),
        getDashboardSummary(),
      ]);
      setExpenses(expensesData);
      setSummary(summaryData);
    } catch (err) {
      let errorMessage = "Failed to load dashboard data. Please check if the backend is running.";
      
      if (err.code === "ECONNABORTED") {
        errorMessage = "Request timeout. Backend might be slow to respond.";
      } else if (err.code === "ECONNREFUSED") {
        errorMessage = "Cannot connect to backend. Make sure it's running on http://localhost:8000";
      } else if (err.response?.status === 500) {
        errorMessage = `Backend error: ${err.response.data?.detail || "Internal server error"}`;
      } else if (err.message === "Network Error") {
        errorMessage = "Network error. Check your backend connection.";
      }
      
      setError(errorMessage);
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleExpenseAdded = (newExpense) => {
    setExpenses([newExpense, ...expenses]);
    fetchData();
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>💰 Spending Dashboard</h1>
          <p style={styles.subtitle}>Track, analyze, and control your spending with AI insights</p>
        </div>

        {error && <div style={styles.errorBanner}>{error}</div>}

        <ExpenseForm onExpenseAdded={handleExpenseAdded} />

        {loading ? (
          <div style={styles.loading}>
            <p>Loading your dashboard...</p>
          </div>
        ) : (
          <>
            {summary && (
              <>
                <div style={styles.summaryGrid}>
                  <SummaryCard
                    title="Total Spent"
                    value={formatAmount(summary.total_spent)}
                    subtitle="This month"
                    icon="💵"
                  />
                  <SummaryCard
                    title="Transactions"
                    value={summary.total_transactions}
                    subtitle="This month"
                    icon="📊"
                  />
                  <SummaryCard
                    title="Impulsive %"
                    value={`${summary.impulse_percentage}%`}
                    subtitle="Of your spending"
                    icon="🚨"
                  />
                  <SummaryCard
                    title="Avg Score"
                    value={`${summary.avg_impulse_score.toFixed(1)}/10`}
                    subtitle="Impulse rating"
                    icon="📈"
                  />
                </div>

                <div style={styles.analyticsGrid}>
                  <div style={styles.moodContainer}>
                    <MoodIndicator
                      mood={summary.money_mood}
                      score={summary.avg_impulse_score}
                    />
                  </div>
                  <div style={styles.challengeContainer}>
                    <ChallengeCard
                      topLeak={summary.top_leak}
                      challenge={summary.challenge}
                    />
                  </div>
                </div>

                <InsightCard insights={summary.insights} />
              </>
            )}

            <ExpenseList expenses={expenses} />
          </>
        )}
      </div>
    </>
  );
}

const styles = {
  container: {
    background: "#f1f5f9",
    minHeight: "100vh",
    padding: "40px 20px",
  },
  header: {
    marginBottom: "40px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#0f172a",
    margin: "0 0 10px 0",
  },
  subtitle: {
    fontSize: "16px",
    color: "#64748b",
    margin: 0,
  },
  errorBanner: {
    background: "#fee2e2",
    color: "#dc2626",
    padding: "16px",
    borderRadius: "8px",
    marginBottom: "24px",
    border: "1px solid #fecaca",
  },
  summaryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  analyticsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
    marginBottom: "40px",
  },
  moodContainer: {
    minHeight: "250px",
  },
  challengeContainer: {
    minHeight: "250px",
  },
  loading: {
    textAlign: "center",
    padding: "60px 20px",
    background: "white",
    borderRadius: "12px",
    color: "#64748b",
    fontSize: "16px",
  },
};

export default Dashboard;
