import axios from 'axios';

const API_URL = import.meta.env?.VITE_API_URL || '/api';

export const getClients = async () => {
 try {
  const { data } = await axios.get(`${API_URL}/clients`);
    return data.data.clients;
    } catch (error) {
    console.error('Erreur lors de la récupération des partenaires:', error);
    throw error;
 }
};