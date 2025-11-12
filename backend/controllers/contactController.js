const { supabase } = require('../config/supabase');

exports.createContactMessage = async (req, res) => {
  try {
    const { name, email, phone, company, subject, message, source } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ status: 'fail', message: 'name, email et message sont requis' });
    }

    const insertPayload = {
      name: String(name).substring(0, 100),
      email: String(email).substring(0, 255),
      phone: phone ? String(phone).substring(0, 20) : null,
      company: company ? String(company).substring(0, 100) : null,
      subject: (subject || 'Nouveau message depuis le site web').substring(0, 255),
      message,
      source: (source || 'Site web - LinkAfrica').substring(0, 100)
    };

    const { data, error } = await supabase
      .from('contact_messages')
      .insert([insertPayload])
      // .select('*')
      .single();

    if (error) {
      console.error('Erreur Supabase:', error);
      return res.status(400).json({ status: 'fail', message: error.message });
    }

    return res.status(201).json({
      status: 'success',
      data: { message: data }
    });
  } catch (err) {
    console.error('Erreur inattendue:', err);
    return res.status(500).json({ status: 'error', message: 'Erreur serveur' });
  }
};