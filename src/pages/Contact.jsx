import { useState } from "react";
import PageTitle from "../components/PageTitle"; 
import { API_BASE } from "../api";

export default function Contact({ title }) { 
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  // Tracks whether the last message was a success or an error, so the text can be coloured right.
  const [statusKind, setStatusKind] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusKind("");
    setStatus("Sending...");

    try {
      // Updated URL for Render backend
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // Show the server's own message, so a repeat submission explains itself.
      const data = await response.json().catch(() => null);

      if (response.ok) {
        setStatusKind("ok");
        setStatus((data && data.message) || "Your details have been sent successfully! ✅");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatusKind("error");
        setStatus((data && data.message) || "Failed to send message. ❌");
      }
    } catch (error) {
      setStatusKind("error");
      setStatus("Server is offline. ❌");
    }
  };

  return (
    <main className="page">
      <PageTitle title={title} /> 
      <h1>Contact Us</h1>
      <p className="page-lede">Have a question? Send us a message!</p>

      <div className="card">
        <form onSubmit={handleSubmit} aria-busy={status === "Sending..."}>
          <div className="field">
            <label htmlFor="contactName">Your Name</label>
            <input id="contactName" type="text" name="name" placeholder="Enter your name" required value={formData.name} onChange={handleChange} />
          </div>

          <div className="field">
            <label htmlFor="contactEmail">Your Email</label>
            <input id="contactEmail" type="email" name="email" placeholder="Enter your email" required value={formData.email} onChange={handleChange} />
          </div>

          <div className="field">
            <label htmlFor="contactMessage">Your Message</label>
            <textarea id="contactMessage" name="message" placeholder="Type your message here" required rows="5" value={formData.message} onChange={handleChange}></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary btn-block">
            Send Message
          </button>
        </form>

        <p aria-live="polite" className={statusKind === "error" ? "status status-error" : statusKind === "ok" ? "status status-ok" : "status"}>
          {status}
        </p>
      </div>
    </main>
  );
}
