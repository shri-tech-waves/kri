import { useState } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/PageTitle"; 
import "./Login.css";
import { API_BASE } from "../api";

export default function ForgotPassword({ title }) { 
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setStatus("Sending reset link...");

    try {
      // Updated URL for Render backend
      const response = await fetch(`${API_BASE}/api/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (response.ok) {
        setStatus("Reset link has been sent to your email! ✅");
      } else {
        setStatus(data.message || "Failed to send email. ❌");
      }
    } catch (error) {
      setStatus("Server is offline. ❌");
    }
  };

  return (
    <main className="login-container">
      <PageTitle title={title} />
      <div className="login-box">
        <h1>Forgot Password</h1>
        <p>Enter your registered email to receive a reset link.</p>

        <form onSubmit={handleReset}>
          <div className="input-group">
            <label htmlFor="resetEmail">Email</label>
            <input 
              id="resetEmail" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Enter your registered email" 
            />
          </div>

          <button type="submit" className="login-btn">
            Send Reset Link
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
