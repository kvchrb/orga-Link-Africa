import axios from 'axios';

const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3001/api';

export const submitContactMessage = async (payload) => {
  const { data } = await axios.post(`${API_URL}/contact-messages`, payload);
  return data.data.message;
};