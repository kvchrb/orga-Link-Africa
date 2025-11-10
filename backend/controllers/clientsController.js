const { supabase } = require('../config/supabase');

exports.getClients = async (req, res) =>{

    try {
        const { data, error } = await supabase
        .from('clients')
        .select('*');

        if (error) {
            console.error('Erreur lors du chargement des clients:', error);
            return res.status(400).json({ status: 'fail', message: error.message });
        }

        return res.status(200).json({
            status: 'success',
            results: data.length,
            data: { clients: data }
        });
        
    } catch (error) {
        console.error('Erreur inattendue:', error);
        return res.status(500).json({ status: 'error', message: 'Erreur serveur' });
    }
}