import { useEffect, useState } from "react";
import api from "../services/api.js";

export default function ReportsAnalytics() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    mine: 0
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/issues/stats")
      .then((res) => setStats(res.data))
      .catch(() => setError("Unable to load analytics data."))
      .finally(() => setLoading(false));
  }, []);

  const reports = [
    { label: "Total Reports", value: stats.total, color: "#1769aa" },
    { label: "Pending", value: stats.pending, color: "#e5a000" },
    { label: "In Progress", value: stats.inProgress, color: "#315bb5" },
    { label: "Resolved", value: stats.resolved, color: "#187344" }
  ];

  const resolutionRate = stats.total > 0
    ? Math.round((stats.resolved / stats.total) * 100)
    : 0;

  return (
    <main className="container">
      <div className="page-heading">
        <p className="eyebrow">CIVICTRACK OVERVIEW</p>
        <h1>Reports & Analytics</h1>
        <p className="muted">
          View complaint statistics and monitor resolution progress.
        </p>
      </div>

      {loading && <p>Loading analytics...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          <section className="stats-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            {reports.map((item) => (
              <div className="stat-card" key={item.label}>
                <span>{item.label}</span>
                <strong style={{ color: item.color }}>
                  {item.value}
                </strong>
              </div>
            ))}
          </section>

          <section className="panel" style={{ marginTop: "25px" }}>
            <h2>Complaint Resolution Overview</h2>
            <p className="muted">
              Percentage of complaints successfully resolved.
            </p>

            <h1 style={{ color: "#187344", fontSize: "38px" }}>
              {resolutionRate}%
            </h1>

            <div style={{
              height: "14px",
              background: "#e6edf5",
              borderRadius: "20px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${resolutionRate}%`,
                height: "100%",
                background: "#187344",
                borderRadius: "20px",
                transition: "width 0.4s"
              }} />
            </div>

            <p className="muted">
              {stats.resolved} out of {stats.total} complaints resolved.
            </p>
          </section>

          <section className="panel" style={{ marginTop: "20px" }}>
            <h2>Complaint Status Summary</h2>

            {reports.slice(1).map((item) => (
              <div key={item.label} style={{ marginTop: "20px" }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                  fontSize: "14px"
                }}>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </div>

                <div style={{
                  height: "9px",
                  background: "#edf1f6",
                  borderRadius: "10px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${stats.total > 0
                      ? (item.value / stats.total) * 100
                      : 0}%`,
                    height: "100%",
                    background: item.color,
                    borderRadius: "10px"
                  }} />
                </div>
              </div>
            ))}
          </section>

          <section className="panel" style={{ marginTop: "20px" }}>
            <h2>My Contribution</h2>
            <p className="muted">
              Total complaints submitted by you.
            </p>
            <h1 style={{ color: "#1769aa", fontSize: "32px" }}>
              {stats.mine}
            </h1>
          </section>
        </>
      )}
    </main>
  );
}
