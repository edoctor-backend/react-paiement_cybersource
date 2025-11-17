import axios from "axios";

export const api = axios.create({
  baseURL: "https://TON-BACKEND.com", // ← change ici
});
