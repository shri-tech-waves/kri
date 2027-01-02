import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { API_BASE } from "../api";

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
      const response = await fetch(`${API_BASE}/api/admin/contacts`, {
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
    <main className="page">
      <PageTitle title={title} />

      <h1>Contact Messages</h1>
      <p className="page-lede">Messages sent from the Contact page, newest first.</p>

      <div className="messages-toolbar">
        <button type="button" onClick={load} className="btn btn-primary">
          Refresh messages
        </button>
        <p aria-live="polite" className="messages-count">
          {state === "loading" ? "Loading messages…" : state === "ready" ? countLine : ""}
        </p>
      </div>

      {state === "error" && (
        <p role="alert" className="status status-error">
          {errorText}
        </p>
      )}

      {state === "ready" && messages.length === 0 && (
        <p className="page-lede">
          There are no messages yet. When someone sends a message from the Contact page, it will appear here.
        </p>
      )}

      {state === "ready" && messages.length > 0 && (
        <ul className="message-list">
          {messages.map((item) => (
            <li key={item.id} className="card message-card">
              <h2 className="message-name">{item.name || "No name given"}</h2>
              <p className="message-email">
                <a href={`mailto:${item.email}`}>{item.email || "No email given"}</a>
              </p>
              <p className="message-body">{item.message}</p>
              <p className="message-date">
                <time dateTime={item.date}>{readableDate(item.date)}</time>
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
