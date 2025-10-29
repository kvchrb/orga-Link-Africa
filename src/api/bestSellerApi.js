import axios from 'axios';

const API_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3001/api';

export const getBestSellers = async () => {
  try {
    const response = await axios.get(`${API_URL}/best-sellers`);
    return response.data.data.bestSellers;
  } catch (error) {
    console.error('Erreur lors de la récupération des best-sellers:', error);
    throw error;
  }
};
