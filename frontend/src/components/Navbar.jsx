import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/login"); }
  return <header className="navbar"><Link className="brand" to="/">CivicTrack</Link>
    <nav>
      {user && <><NavLink to="/">Dashboard</NavLink><NavLink to="/report">Report Issue</NavLink><NavLink to="/my-reports">My Reports</NavLink><NavLink to="/explore">Explore</NavLink>{user.role === "admin" && <NavLink to="/admin">Admin</NavLink>}</>}
    </nav>
    <div>{user ? <><span className="user-label">{user.name}</span><button className="btn btn-small btn-outline" onClick={signOut}>Logout</button></> : <Link className="btn btn-small" to="/login">Login</Link>}</div>
  </header>;
}
