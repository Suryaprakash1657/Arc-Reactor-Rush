// Use environment variable for API base URL, fallback to production if not set
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://arc-reactor-rush.onrender.com/api";
export default API_BASE_URL;
