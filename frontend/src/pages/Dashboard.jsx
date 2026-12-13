import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
export default function Dashboard() {
  const [stats,setStats]=useState({total:0,pending:0,inProgress:0,resolved:0,mine:0});
  const [error,setError]=useState(""); const {user}=useAuth();
  useEffect(()=>{api.get("/issues/stats").then(r=>setStats(r.data)).catch(e=>setError(e.response?.data?.message||"Could not load statistics"));},[]);
  return <main className="container"><section className="hero"><div><p className="eyebrow">COMMUNITY ISSUE PORTAL</p><h1>Make your neighbourhood better.</h1><p>Report public infrastructure issues, follow their progress, and help your community.</p><Link className="btn" to="/report">Report an issue</Link></div><div className="hero-mark">CT</div></section>
    <div className="welcome-row"><div><h2>Hello, {user?.name || "Citizen"}</h2><p className="muted">Here is the current CivicTrack overview.</p></div><Link to="/explore">Explore public reports →</Link></div>
    {error&&<p className="error">{error}</p>}<section className="stats-grid">
      {[["All reports",stats.total],["Pending",stats.pending],["In progress",stats.inProgress],["Resolved",stats.resolved],["My reports",stats.mine]].map(([label,value])=><div className="stat-card" key={label}><span>{label}</span><strong>{value}</strong></div>)}
    </section>
    <section className="panel info-panel"><h2>How CivicTrack works</h2><div className="steps"><div><b>01</b><h3>Report</h3><p>Share the issue, category and location.</p></div><div><b>02</b><h3>Review</h3><p>Administrators verify and assign the report.</p></div><div><b>03</b><h3>Resolve</h3><p>Track progress until the issue is resolved.</p></div></div></section>
  </main>;
}
