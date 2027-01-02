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
    <main className="auth-page">
      <PageTitle title={title} />
      <div className="auth-card">
        <h1>Forgot Password</h1>
        <p className="auth-sub">Enter your registered email to receive a reset link.</p>

        <form onSubmit={handleReset}>
          <div className="field">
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

          <button type="submit" className="btn btn-primary btn-block">
            Send Reset Link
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
