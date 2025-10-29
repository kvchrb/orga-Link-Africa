import axios from 'axios';

const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3001/api';

export const getArticles = async () => {
  const { data } = await axios.get(`${API_URL}/articles`);
  return data.data.articles;
};