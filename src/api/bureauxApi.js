import axios from "axios";

const API_URL = import.meta.env?.VITE_API_URL || "http://localhost:3001/api";

export const getBureaux = async () => {
  try {
    const { data } = await axios.get(`${API_URL}/bureaux`);
    return data.data.bureaux;
  } catch (error) {
    console.error("Erreur lors de la récupération des bureaux:", error);
    throw error;
  }
};
