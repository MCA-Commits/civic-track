import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:""}); const [error,setError]=useState("");
  const {authenticate}=useAuth(); const navigate=useNavigate();
  async function submit(e){e.preventDefault();setError("");try{await authenticate("register",form);navigate("/");}catch(err){setError(err.response?.data?.message||"Registration failed");}}
  return <div className="auth-wrap"><form className="panel auth-panel" onSubmit={submit}><p className="eyebrow">JOIN YOUR COMMUNITY</p><h1>Create account</h1>
    {error&&<p className="error">{error}</p>}
    <label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
    <label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    <label>Password<input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
    <button className="btn full">Register</button><p className="muted center">Already registered? <Link to="/login">Login</Link></p>
  </form></div>;
}
