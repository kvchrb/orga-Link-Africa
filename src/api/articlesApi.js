import axios from 'axios';

const API_URL = import.meta.env?.VITE_API_URL || '/api';

export const getArticles = async () => {
 try {
  const { data } = await axios.get(`${API_URL}/articles`);
  return data.data.articles;
 } catch (error) {
  console.error('Erreur lors de la récupération des articles:', error);
  throw error;
 }
};