export default function IssueCard({ issue }) {
  return <article className="issue-card">
    <div className="card-top"><span className="tag">{issue.category}</span><span className={`status status-${issue.status?.toLowerCase().replaceAll(" ", "-")}`}>{issue.status}</span></div>
    <h3>{issue.title}</h3><p>{issue.description}</p>
    <p className="muted">📍 {issue.location}</p>
    <div className="card-foot"><span>{issue.complaintId}</span><span>{issue.department || "Unassigned"}</span></div>
  </article>;
}
