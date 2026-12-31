// Where the backend lives.
//
// On his own computer the site runs on port 5173 and the backend runs on port
// 5000, side by side. The deployed site talks to the backend on Render instead.
// VITE_API_URL overrides both if it is ever set.
const PRODUCTION_API = "https://sri-nav-tech-backend.onrender.com";
const DEVELOPMENT_API = "http://localhost:5000";

export const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? DEVELOPMENT_API : PRODUCTION_API);
