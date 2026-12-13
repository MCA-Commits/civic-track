import { useEffect,useState } from "react";
import api from "../services/api.js";
const statuses=["Pending","Verified","In Progress","Resolved"];
export default function Admin(){
 const [issues,setIssues]=useState([]);
 const [error,setError]=useState("");
 const [message,setMessage]=useState("");
 async function load(){
    try{const {data}=await api.get("/admin/issues");
    setIssues(data.issues);}
    catch(e){setError(e.response?.data?.message||"Unable to load admin reports");}}
 useEffect(()=>{load();},[]);
 async function update(id,values)
 {setError("");setMessage("");
    try{await api.patch(`/admin/issues/${id}`,values);
    setMessage("Issue updated successfully.");load();}
    catch(e){setError(e.response?.data?.message||"Update failed");}}
 return <main className="container">
    <div className="page-heading">
        <p className="eyebrow">ADMINISTRATION</p>
        <h1>Issue management</h1>
        <p className="muted">Verify reports, assign departments and update progress.</p></div>
 {error&&<p className="error">{error}</p>}{message&&<p className="success">{message}</p>}
 <div className="admin-list">{issues.map(issue=><article className="panel admin-item" key={issue._id}><div className="admin-details"><span className="tag">{issue.category}</span><h3>{issue.title}</h3><p>{issue.complaintId} · {issue.location}</p><p className="muted">Reported by: {issue.reportedBy?.name||"Citizen"}</p><p>{issue.description}</p></div>
 <div className="admin-controls"><label>Status<select value={issue.status} onChange={e=>update(issue._id,{status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label><label>Department<select value={issue.department||"Unassigned"} onChange={e=>update(issue._id,{department:e.target.value})}>{["Unassigned","Roads Department","Water Department","Electricity Board","Sanitation Department","Public Works Department"].map(d=><option key={d}>{d}</option>)}</select></label></div></article>)}</div>
 {issues.length===0&&!error&&<div className="empty panel">No reports are available.</div>}</main>;
}
