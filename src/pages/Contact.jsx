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
    <main style={{ maxWidth: "600px", margin: "3rem auto", padding: "2rem", background: "#f8fafc", borderRadius: "10px" }}>
      <PageTitle title={title} /> 
      <h1>Contact Us</h1>
      <p>Have a question? Send us a message!</p>

      <form onSubmit={handleSubmit} aria-busy={status === "Sending..."} style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1.5rem" }}>
        <div>
          <label htmlFor="contactName" style={{ display: "block", marginBottom: "0.25rem" }}>Your Name</label>
          <input id="contactName" type="text" name="name" placeholder="Enter your name" required value={formData.name} onChange={handleChange} style={{ width: "100%", padding: "0.75rem", borderRadius: "5px", border: "1px solid #ccc" }} />
        </div>

        <div>
          <label htmlFor="contactEmail" style={{ display: "block", marginBottom: "0.25rem" }}>Your Email</label>
          <input id="contactEmail" type="email" name="email" placeholder="Enter your email" required value={formData.email} onChange={handleChange} style={{ width: "100%", padding: "0.75rem", borderRadius: "5px", border: "1px solid #ccc" }} />
        </div>

        <div>
          <label htmlFor="contactMessage" style={{ display: "block", marginBottom: "0.25rem" }}>Your Message</label>
          <textarea id="contactMessage" name="message" placeholder="Type your message here" required rows="5" value={formData.message} onChange={handleChange} style={{ width: "100%", padding: "0.75rem", borderRadius: "5px", border: "1px solid #ccc" }}></textarea>
        </div>
        
        <button type="submit" style={{ padding: "0.75rem", background: "#1e3a8a", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
          Send Message
        </button>
      </form>

      <div aria-live="polite" style={{ marginTop: "1rem", fontWeight: "bold", color: statusKind === "error" ? "red" : "green" }}>
        {status}
      </div>
    </main>
  );
}