import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import PageTitle from "../components/PageTitle"; 
import "./Login.css";
import { API_BASE } from "../api";

export default function Signup({ title }) { 
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setStatus("Creating account...");

    try {
      // Updated URL for Render backend
      const response = await fetch(`${API_BASE}/api/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok) {
        setStatus("Account created! Please login. ✅");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setStatus(data.message || "Failed to create account. ❌");
      }
    } catch (error) {
      setStatus("Server is offline. ❌");
    }
  };

  return (
    <main className="auth-page">
      <PageTitle title={title} />
      <div className="auth-card">
        <h1>Create an Account</h1>
        <p className="auth-sub">Set up access to the Sri Nav Tech site.</p>

        <form onSubmit={handleSignup} aria-busy={status === "Creating account..."}>
          <div className="field">
            <label htmlFor="signupName">Full Name</label>
            <input 
              id="signupName" type="text" placeholder="Enter your full name" required 
              value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
            />
          </div>

          <div className="field">
            <label htmlFor="signupEmail">Email Address</label>
            <input 
              id="signupEmail" type="email" placeholder="Enter your email" required 
              value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
            />
          </div>

          <div className="field">
            <label htmlFor="signupPassword">Password</label>
            <input 
              id="signupPassword" type="password" placeholder="Create a password" required 
              value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Sign Up
          </button>
        </form>

        <div
          aria-live="polite"
          className={status ? (status.includes("✅") ? "status status-ok" : "status status-error") : "status"}
        >
          {status}
        </div>
        
        <p className="auth-alt">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </main>
  );
}
