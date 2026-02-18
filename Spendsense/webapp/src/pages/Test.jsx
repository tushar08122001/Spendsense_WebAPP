import { useState, useEffect } from "react";

function Test() {
  const [apiUrl, setApiUrl] = useState("");
  const [result, setResult] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    const url = `${protocol}//${hostname}:8000/api/v1/dashboard/summary`;
    setApiUrl(url);

    // Try to fetch
    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setResult(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "monospace" }}>
      <h1>🧪 API Connection Test</h1>
      <p>
        <strong>API URL:</strong> {apiUrl}
      </p>
      <p>
        <strong>Status:</strong>{" "}
        {loading ? "Loading..." : error ? `❌ ${error}` : "✅ Connected"}
      </p>

      {error && (
        <div style={{ background: "#fee2e2", padding: "10px", marginTop: "10px" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {Object.keys(result).length > 0 && (
        <div style={{ background: "#dcfce7", padding: "10px", marginTop: "10px" }}>
          <strong>Response:</strong>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Test;
