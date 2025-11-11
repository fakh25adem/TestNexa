import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:1919/api/user",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
