import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ReportIssue from "./pages/ReportIssue.jsx";
import MyReports from "./pages/MyReports.jsx";
import Explore from "./pages/Explore.jsx";
import Admin from "./pages/Admin.jsx";
import ReportsAnalytics from "./pages/ReportsAnalytics.jsx";

function PrivateRoute({ children, admin = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== "admin") return <Navigate to="/" replace />;
  return children;
}
export default function App() {
  return <><Navbar /><Routes>
    <Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} />
    <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
    <Route path="/report" element={<PrivateRoute><ReportIssue /></PrivateRoute>} />
    <Route path="/my-reports" element={<PrivateRoute><MyReports /></PrivateRoute>} />
    <Route path="/explore" element={<PrivateRoute><Explore /></PrivateRoute>} />
    <Route path="/admin" element={<PrivateRoute admin><Admin /></PrivateRoute>} />
    <Route path="*" element={<Navigate to="/" replace />} />
    <Route path="/analytics" element={<PrivateRoute><Explore/></PrivateRoute>} />
    <Route path="/admin" element={<PrivateRoute admin><Admin/></PrivateRoute>} />
  </Routes></>;
}
