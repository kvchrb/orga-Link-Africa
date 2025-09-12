# 📋 Documentation API Contact - LinkAfrica2

## 🎯 Vue d'ensemble

Cette documentation explique comment fonctionne l'API de contact qui envoie les messages vers la base de données Supabase dans la table `contact_messages`.

## 📁 Structure des fichiers

```
src/
├── api/
│   └── contact.js              # API principale pour gérer les messages
├── pages/
│   └── supabaseClient.js       # Configuration client Supabase
└── components/
    └── ContactSection.jsx      # Composant formulaire de contact
```

## 🔧 Configuration Supabase

### 1. Client Supabase (`src/pages/supabaseClient.js`)

```javascript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ykibiehehuetucrsfvko.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

**⚠️ Important :** 
- Remplacez `supabaseUrl` par l'URL de votre projet Supabase
- Remplacez `supabaseAnonKey` par votre clé anonyme Supabase

## 🗄️ Structure de la table `contact_messages`

```sql
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  subject VARCHAR(500),
  message TEXT NOT NULL,
  source VARCHAR(100),
  is_read BOOLEAN DEFAULT FALSE,
  is_starred BOOLEAN DEFAULT FALSE,
  is_archived BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 API Contact (`src/api/contact.js`)

### Fonction principale : `submitContactForm`

```javascript
export const submitContactForm = async (formData) => {
  try {
    // Préparer les données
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

    if (error) throw error;

    // Notification email (simulation)
    await sendEmailNotification(contactData);

    return { success: true, data: data[0] };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
```

### Paramètres d'entrée

| Champ | Type | Requis | Description |
|-------|------|--------|-------------|
| `name` | string | ✅ | Nom complet du contact |
| `email` | string | ✅ | Adresse email |
| `phone` | string | ❌ | Numéro de téléphone |
| `company` | string | ❌ | Nom de l'entreprise |
| `subject` | string | ❌ | Sujet du message |
| `message` | string | ✅ | Contenu du message |
| `source` | string | ❌ | Source du message |

### Valeur de retour

```javascript
// Succès
{
  success: true,
  data: {
    id: 123,
    name: "John Doe",
    email: "john@example.com",
    // ... autres champs
  }
}

// Erreur
{
  success: false,
  error: "Message d'erreur"
}
```

## 🎨 Utilisation dans un composant React

### Exemple complet

```javascript
import React, { useState } from 'react';
import { submitContactForm } from '../api/contact';

export function MonComposantContact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Préparer les données
      const messageData = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        subject: 'Nouveau message depuis le site web',
        message: formData.message,
        source: 'Site web - Mon composant'
      };

      // Envoyer vers Supabase
      const result = await submitContactForm(messageData);

      if (result.success) {
        setSubmitStatus('success');
        // Réinitialiser le formulaire
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          company: '',
          message: ''
        });
      } else {
        throw new Error(result.error);
      }

    } catch (error) {
      console.error('Erreur:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Vos champs de formulaire */}
      
      {submitStatus === 'success' && (
        <div className="success-message">
          Message envoyé avec succès !
        </div>
      )}
      
      {submitStatus === 'error' && (
        <div className="error-message">
          Erreur lors de l'envoi. Veuillez réessayer.
        </div>
      )}
      
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Envoi...' : 'Envoyer'}
      </button>
    </form>
  );
}
```

## 🔄 Réutilisation pour d'autres composants

### 1. Formulaire de newsletter

```javascript
import { submitContactForm } from '../api/contact';

const handleNewsletterSubmit = async (email) => {
  const result = await submitContactForm({
    name: 'Abonnement Newsletter',
    email: email,
    subject: 'Abonnement à la newsletter',
    message: 'Demande d\'abonnement à la newsletter',
    source: 'Newsletter - Footer'
  });
  
  return result;
};
```

### 2. Formulaire de devis

```javascript
import { submitContactForm } from '../api/contact';

const handleQuoteRequest = async (quoteData) => {
  const result = await submitContactForm({
    name: `${quoteData.firstName} ${quoteData.lastName}`,
    email: quoteData.email,
    phone: quoteData.phone,
    company: quoteData.company,
    subject: 'Demande de devis',
    message: `Service demandé: ${quoteData.service}\nBudget: ${quoteData.budget}\nDétails: ${quoteData.details}`,
    source: 'Formulaire de devis'
  });
  
  return result;
};
```

### 3. Support technique

```javascript
import { submitContactForm } from '../api/contact';

const handleSupportTicket = async (ticketData) => {
  const result = await submitContactForm({
    name: ticketData.name,
    email: ticketData.email,
    subject: `Support - ${ticketData.category}`,
    message: `Priorité: ${ticketData.priority}\nProblème: ${ticketData.issue}`,
    source: 'Support technique'
  });
  
  return result;
};
```

## 🛠️ Personnalisation avancée

### Ajouter des champs personnalisés

Si vous voulez ajouter des champs spécifiques à votre table :

1. **Modifiez la table Supabase** :
```sql
ALTER TABLE contact_messages 
ADD COLUMN custom_field VARCHAR(255),
ADD COLUMN priority INTEGER DEFAULT 1;
```

2. **Mettez à jour l'API** :
```javascript
const contactData = {
  // ... champs existants
  custom_field: formData.customField,
  priority: formData.priority || 1
};
```

### Gestion des erreurs personnalisée

```javascript
const handleSubmit = async (formData) => {
  try {
    const result = await submitContactForm(formData);
    
    if (!result.success) {
      // Gestion spécifique selon le type d'erreur
      if (result.error.includes('duplicate')) {
        throw new Error('Ce message a déjà été envoyé');
      } else if (result.error.includes('network')) {
        throw new Error('Problème de connexion. Vérifiez votre internet.');
      } else {
        throw new Error('Erreur inconnue. Contactez le support.');
      }
    }
    
    return result;
  } catch (error) {
    // Log pour le debug
    console.error('Erreur détaillée:', error);
    throw error;
  }
};
```

## 📊 Monitoring et Analytics

### Ajouter des métriques

```javascript
const submitContactForm = async (formData) => {
  try {
    // ... code existant
    
    // Analytics (optionnel)
    if (typeof gtag !== 'undefined') {
      gtag('event', 'contact_form_submit', {
        event_category: 'engagement',
        event_label: formData.source
      });
    }
    
    return { success: true, data: data[0] };
  } catch (error) {
    // Analytics pour les erreurs
    if (typeof gtag !== 'undefined') {
      gtag('event', 'contact_form_error', {
        event_category: 'error',
        event_label: error.message
      });
    }
    
    return { success: false, error: error.message };
  }
};
```

## 🔐 Sécurité

### Validation côté client

```javascript
const validateFormData = (formData) => {
  const errors = {};
  
  if (!formData.name || formData.name.length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères';
  }
  
  if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Email invalide';
  }
  
  if (!formData.message || formData.message.length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères';
  }
  
  return errors;
};
```

### Rate limiting (côté Supabase)

Configurez des politiques RLS (Row Level Security) dans Supabase pour limiter les insertions :

```sql
-- Politique pour limiter à 5 messages par email par heure
CREATE POLICY "rate_limit_contact" ON contact_messages
FOR INSERT WITH CHECK (
  (SELECT COUNT(*) FROM contact_messages 
   WHERE email = NEW.email 
   AND created_at > NOW() - INTERVAL '1 hour') < 5
);
```

## 🚀 Déploiement

### Variables d'environnement

Créez un fichier `.env.local` :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anonyme
```

Puis utilisez-les dans `supabaseClient.js` :

```javascript
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
```

## 📞 Support

Si vous rencontrez des problèmes :

1. Vérifiez la console du navigateur pour les erreurs
2. Vérifiez que Supabase est accessible
3. Vérifiez les permissions de la table `contact_messages`
4. Consultez les logs Supabase dans le dashboard

---

**✨ Cette API est maintenant prête à être utilisée dans tout votre projet LinkAfrica2 !**
