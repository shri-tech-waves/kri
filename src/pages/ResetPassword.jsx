import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import PageTitle from "../components/PageTitle"; 
import "./Login.css";
import { API_BASE } from "../api";

export default function ResetPassword({ title }) { 
  const { id } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setStatus("Updating password...");

    try {
      // Updated URL for Render backend
      const response = await fetch(`${API_BASE}/api/reset-password/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();

      if (response.ok) {
        setStatus("Password updated successfully! ✅ Redirecting to login...");
        setTimeout(() => navigate("/login"), 3000);
      } else {
        setStatus(data.message || "Failed to update password. ❌");
      }
    } catch (error) {
      setStatus("Server is offline. ❌");
    }
  };

  return (
    <main className="login-container">
      <PageTitle title={title} />
      <div className="login-box">
        <h1>Reset Your Password</h1>
        <p>Enter your new password below.</p>

        <form onSubmit={handleReset} aria-busy={status === "Updating password..."}>
          <div className="input-group">
            <label htmlFor="newPassword">New Password</label>
            <input 
              id="newPassword" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter new password" 
            />
          </div>

          <button type="submit" className="login-btn">
            Update Password
          </button>
        </form>

        <div aria-live="polite" style={{ marginTop: "1rem", fontWeight: "bold", color: status.includes("✅") ? "#15803d" : "#ef4444" }}>
          {status}
        </div>

        <p style={{ marginTop: "1rem", marginBottom: 0 }}>
          <Link to="/login" style={{ color: "#1e3a8a", fontSize: "0.9rem", textDecoration: "underline" }}>
            Back to Login
          </Link>
        </p>
      </div>
    </main>
  );
}
