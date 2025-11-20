import axios from 'axios';

// Base URL for backend API
// Prefer VITE_API_URL (e.g. http://localhost:3001/api). If not set, fallback to '/api'
// assuming a dev proxy or same-origin deployment handles routing.
const API_URL = import.meta.env?.VITE_API_URL || '/api';

export const submitContactMessage = async (payload) => {
  try {
    const { data } = await axios.post(`${API_URL}/contact-messages`, payload, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return data.data.message;
  } catch (err) {
    const status = err?.response?.status;
    const msg = err?.response?.data?.message || err?.message || 'Unknown error';
    throw new Error(`Echec envoi contact (${status || 'no-status'}): ${msg}`);
  }
};