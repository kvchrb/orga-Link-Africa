// API endpoint pour gérer les messages de contact
import { supabase } from '../supabaseClient';

export const submitContactForm = async (formData) => {
  try {
    // Préparer les données pour Supabase
    const contactData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone || null,
      company: formData.company || 'Non spécifié',
      subject: formData.subject || 'Nouveau message depuis le site web',
      message: formData.message,
      source: formData.source || 'Site web - Formulaire contact',
      is_read: false,
      is_starred: false,
      is_archived: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // Insérer dans Supabase
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([contactData])
      .select();

    if (error) {
      console.error('Erreur Supabase:', error);
      throw error;
    }

    // Envoyer aussi par email (simulation)
    await sendEmailNotification(contactData);

    return { success: true, data: data[0] };
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error);
    return { success: false, error: error.message };
  }
};

const sendEmailNotification = async (contactData) => {
  // Simulation d'envoi d'email
  // Dans un vrai projet, vous utiliseriez un service comme SendGrid, Nodemailer, etc.
  console.log('📧 Email envoyé à dakar@linkafrica.com');
  console.log('Contenu:', {
    from: contactData.email,
    subject: `[Site Web] ${contactData.subject}`,
    body: `
      Nouveau message reçu depuis le site web:
      
      Nom: ${contactData.name}
      Email: ${contactData.email}
      Téléphone: ${contactData.phone || 'Non fourni'}
      Entreprise: ${contactData.company}
      
      Message:
      ${contactData.message}
      
      Source: ${contactData.source}
      Date: ${new Date(contactData.created_at).toLocaleString('fr-FR')}
    `
  });
  
  return Promise.resolve();
};

export default { submitContactForm };
