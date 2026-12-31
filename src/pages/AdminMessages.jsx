import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";

const API = "https://sri-nav-tech-backend.onrender.com";

// Reads the token kept at sign-in. Without one there is nothing to show.
function savedToken() {
  return localStorage.getItem("sessionToken") || "";
}

function readableDate(value) {
  if (!value) return "Date not recorded";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date not recorded";
  return date.toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" });
}

export default function AdminMessages({ title }) {
  const [messages, setMessages] = useState([]);
  const [state, setState] = useState("loading");
  const [errorText, setErrorText] = useState("");
  const navigate = useNavigate();

  const load = useCallback(async () => {
    const token = savedToken();
    if (!token) {
      navigate("/login");
      return;
    }
    setState("loading");
    setErrorText("");
    try {
      const response = await fetch(`${API}/api/admin/contacts`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // The sign-in has expired or was never valid, so send them to sign in.
      if (response.status === 401) {
        localStorage.removeItem("sessionToken");
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("isAdmin");
        navigate("/login");
        return;
      }

      const data = await response.json().catch(() => null);
      if (!response.ok || !data || !data.success) {
        setState("error");
        setErrorText((data && data.message) || "Could not load the messages. Please try again.");
        return;
      }
      setMessages(data.messages || []);
      setState("ready");
    } catch (error) {
      setState("error");
      setErrorText("Could not reach the server. Check your connection and try again.");
    }
  }, [navigate]);

  useEffect(() => {
    load();
  }, [load]);

  const countLine =
    messages.length === 0
      ? "No messages yet."
      : messages.length === 1
      ? "1 message."
      : `${messages.length} messages.`;

  return (
    <main style={{ maxWidth: "760px", margin: "4rem auto", padding: "0 1.5rem", fontFamily: "'Segoe UI', sans-serif" }}>
      <PageTitle title={title} />

      <h1 style={{ fontSize: "2.2rem", color: "#1e293b", marginBottom: "0.5rem" }}>Contact Messages</h1>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>
        Messages sent from the Contact page, newest first.
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        <button
          type="button"
          onClick={load}
          style={{ padding: "0.6rem 1.2rem", background: "#2563eb", color: "white", border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer" }}
        >
          Refresh messages
        </button>
        <p aria-live="polite" style={{ margin: 0, fontWeight: "600", color: "#1e293b" }}>
          {state === "loading" ? "Loading messages…" : state === "ready" ? countLine : ""}
        </p>
      </div>

      {state === "error" && (
        <p role="alert" style={{ color: "#b91c1c", fontWeight: "600" }}>
          {errorText}
        </p>
      )}

      {state === "ready" && messages.length === 0 && (
        <p style={{ color: "#475569" }}>
          There are no messages yet. When someone sends a message from the Contact page, it will appear here.
        </p>
      )}

      {state === "ready" && messages.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {messages.map((item) => (
            <li
              key={item.id}
              style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "1.25rem 1.5rem", marginBottom: "1rem" }}
            >
              <h2 style={{ fontSize: "1.15rem", color: "#1e293b", margin: "0 0 0.25rem" }}>
                {item.name || "No name given"}
              </h2>
              <p style={{ margin: "0 0 0.75rem" }}>
                <a href={`mailto:${item.email}`} style={{ color: "#1e3a8a" }}>
                  {item.email || "No email given"}
                </a>
              </p>
              <p style={{ margin: "0 0 0.75rem", color: "#334155", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                {item.message}
              </p>
              <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>
                <time dateTime={item.date}>{readableDate(item.date)}</time>
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
