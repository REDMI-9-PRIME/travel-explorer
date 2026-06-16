import axios from "axios";

const api = axios.create({
 baseURL: "https://backend-travel-explorer.onrender.com/"
});

export default api;
