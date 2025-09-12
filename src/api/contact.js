// API endpoint pour gérer les messages de contact
import { supabase } from '../pages/supabaseClient';

export const submitContactForm = async (formData) => {
  try {
    // Préparer les données selon la structure exacte de la table
    const contactData = {
      name: formData.name?.substring(0, 100) || '', // Limité à 100 caractères
      email: formData.email?.substring(0, 255) || '', // Limité à 255 caractères
      phone: formData.phone?.substring(0, 20) || null, // Limité à 20 caractères
      company: formData.company?.substring(0, 100) || null, // Limité à 100 caractères
      subject: (formData.subject || 'Nouveau message depuis le site web').substring(0, 255), // Requis, limité à 255
      message: formData.message || '', // Requis
      source: (formData.source || 'Site web - Formulaire contact').substring(0, 100) // Limité à 100 caractères
      // Les autres champs (is_read, is_starred, is_archived, created_at, updated_at) ont des valeurs par défaut dans la DB
    };

    // Validation des champs requis
    if (!contactData.name || !contactData.email || !contactData.message) {
      throw new Error('Les champs nom, email et message sont obligatoires');
    }

    // Log pour debug
    console.log('Données à insérer:', contactData);

    // Insérer dans Supabase
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([contactData])
      .select();

    if (error) {
      console.error('Erreur Supabase détaillée:', error);
      console.error('Données envoyées:', contactData);
      throw new Error(`Erreur base de données: ${error.message}`);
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
