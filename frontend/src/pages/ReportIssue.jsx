import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
const initial={title:"",category:"Roads",description:"",location:"",imageUrl:""};
export default function ReportIssue(){
  const [form,setForm]=useState(initial);const [message,setMessage]=useState("");const [error,setError]=useState("");const navigate=useNavigate();
  function change(e){setForm({...form,[e.target.name]:e.target.value});}
  async function submit(e){e.preventDefault();setError("");setMessage("");try{const {data}=await api.post("/issues",form);setMessage(`Report created. Complaint ID: ${data.issue.complaintId}`);setForm(initial);setTimeout(()=>navigate("/my-reports"),1200);}catch(err){setError(err.response?.data?.message||"Could not submit report");}}
  return <main className="container narrow"><div className="page-heading"><p className="eyebrow">CITIZEN SERVICES</p><h1>Report an issue</h1><p className="muted">Provide clear details so the concerned department can act.</p></div>
    <form className="panel form-panel" onSubmit={submit}>{error&&<p className="error">{error}</p>}{message&&<p className="success">{message}</p>}
      <label>Issue title<input name="title" required maxLength="100" value={form.title} onChange={change} placeholder="Example: Streetlight not working"/></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{["Roads","Water Supply","Electricity","Sanitation","Streetlights","Drainage","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Description<textarea name="description" required rows="5" value={form.description} onChange={change} placeholder="Describe the issue..."/></label>
      <label>Location<input name="location" required value={form.location} onChange={change} placeholder="Street, area or landmark"/></label>
      <label>Image URL (optional)<input name="imageUrl" type="url" value={form.imageUrl} onChange={change} placeholder="https://..."/></label>
      <button className="btn">Submit report</button>
    </form>
  </main>;
}
