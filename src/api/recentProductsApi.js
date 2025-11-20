import axios from "axios";

const API_URL = import.meta.env?.VITE_API_URL || '/api';

export const getRecentProducts = async () => {
    try {
        const { data } = await axios.get(`${API_URL}/recent-products`);
        return data.data.recent_terminals;
    } catch (error) {
        console.error('Erreur lors de la récupération des produits récents(api):', error);
        throw error;
    }
};
