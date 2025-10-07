const { supabase } = require('../config/supabase');

// Récupérer tous les best-sellers
exports.getBestSellers = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('best_seller_sections')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error('Erreur Supabase:', error);
      return res.status(400).json({ error: error.message });
    }

    res.status(200).json({
      status: 'success',
      results: data.length,
      data: {
        bestSellers: data
      }
    });
  } catch (error) {
    console.error('Erreur inattendue:', error);
    res.status(500).json({
      status: 'error',
      message: 'Une erreur est survenue lors de la récupération des best-sellers'
    });
  }
};
