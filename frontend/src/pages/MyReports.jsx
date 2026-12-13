import { useEffect,useState } from "react";
import api from "../services/api.js";
import IssueCard from "../components/IssueCard.jsx";
export default function MyReports(){
 const [issues,setIssues]=useState([]);const [error,setError]=useState("");
 useEffect(()=>{api.get("/issues/mine").then(r=>setIssues(r.data.issues)).catch(e=>setError(e.response?.data?.message||"Unable to load reports"));},[]);
 return <main className="container"><div className="page-heading"><p className="eyebrow">YOUR ACTIVITY</p><h1>My reports</h1><p className="muted">Track the status of issues you have submitted.</p></div>
 {error&&<p className="error">{error}</p>}{issues.length===0&&!error?<div className="empty panel">You have not submitted any reports yet.</div>:<div className="issue-grid">{issues.map(i=><IssueCard key={i._id} issue={i}/>)}</div>}</main>;
}
