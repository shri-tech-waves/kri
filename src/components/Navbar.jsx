import { Link, useNavigate } from "react-router-dom";
import { API_BASE } from "../api";

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = async () => {
    // Tell the server to forget this sign-in, so the token stops working.
    const token = localStorage.getItem("sessionToken");
    if (token) {
      try {
        await fetch(`${API_BASE}/api/logout`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (error) {
        // The browser is clearing the token either way.
      }
    }
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("sessionToken");
    localStorage.removeItem("isAdmin");
    navigate("/login");
  };

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <div className="nav-left">
          <Link to="/" className="nav-brand">Sri Nav Tech</Link>
          {isLoggedIn && <span className="nav-chip">Hi, {userName}</span>}
        </div>

        {isLoggedIn ? (
          <button onClick={handleLogout} className="nav-action nav-action-quiet">
            Logout
          </button>
        ) : (
          <Link to="/login" className="nav-action nav-action-primary">
            Login
          </Link>
        )}

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/contact" className="nav-link">Contact Us</Link>
          <Link to="/downloads" className="nav-link">Downloads</Link>
          {isLoggedIn && isAdmin && (
            <Link to="/admin/messages" className="nav-link">Messages</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
