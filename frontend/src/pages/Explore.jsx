import { useEffect,useState } from "react";
import api from "../services/api.js";
import IssueCard from "../components/IssueCard.jsx";
export default function Explore(){
 const [issues,setIssues]=useState([]);const [q,setQ]=useState("");const [status,setStatus]=useState("");const [error,setError]=useState("");
 useEffect(()=>{const params={};if(q)params.q=q;if(status)params.status=status;api.get("/issues/explore",{params}).then(r=>setIssues(r.data.issues)).catch(e=>setError(e.response?.data?.message||"Unable to load reports"));},[q,status]);
 return <main className="container"><div className="page-heading"><p className="eyebrow">COMMUNITY</p><h1>Explore issues</h1><p className="muted">Browse verified public reports and follow their progress.</p></div>
 <div className="filters"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, location or complaint ID"/><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{["Verified","In Progress","Resolved"].map(x=><option key={x}>{x}</option>)}</select></div>
 {error&&<p className="error">{error}</p>}{issues.length===0&&!error?<div className="empty panel">No matching public reports found.</div>:<div className="issue-grid">{issues.map(i=><IssueCard key={i._id} issue={i}/>)}</div>}</main>;
}
