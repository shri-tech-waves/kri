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
    <main className="auth-page">
      <PageTitle title={title} />
      <div className="auth-card">
        <h1>Reset Your Password</h1>
        <p className="auth-sub">Enter your new password below.</p>

        <form onSubmit={handleReset} aria-busy={status === "Updating password..."}>
          <div className="field">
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

          <button type="submit" className="btn btn-primary btn-block">
            Update Password
          </button>
        </form>

        <div
          aria-live="polite"
          className={status ? (status.includes("✅") ? "status status-ok" : "status status-error") : "status"}
        >
          {status}
        </div>

        <p className="auth-alt">
          <Link to="/login">Back to Login</Link>
        </p>
      </div>
    </main>
  );
}
