const {supabase} = require('../config/supabase');

exports.getRecentProducts = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('recent_terminals')
            .select('*');

        if (error) {
            console.error('Erreur lors du chargement des terminaux récents:', error);
            return res.status(400).json({ status: 'fail', message: error.message });
        }

        return res.status(200).json({
            status: 'success',
            results: data.length,
            data: { recent_terminals: data }
        });
    } catch (error) {
        console.error('Erreur inattendue:', error);
        return res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
}
