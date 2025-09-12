# 🐛 Guide de Débogage - Formulaire de Contact

## ✅ Corrections Apportées

### 1. Structure de données corrigée
L'API a été mise à jour pour respecter exactement votre structure de table :

```javascript
const contactData = {
  name: formData.name?.substring(0, 100) || '',        // VARCHAR(100) NOT NULL
  email: formData.email?.substring(0, 255) || '',      // VARCHAR(255) NOT NULL  
  phone: formData.phone?.substring(0, 20) || null,     // VARCHAR(20) NULL
  company: formData.company?.substring(0, 100) || null, // VARCHAR(100) NULL
  subject: (formData.subject || 'Nouveau message depuis le site web').substring(0, 255), // VARCHAR(255) NOT NULL
  message: formData.message || '',                      // TEXT NOT NULL
  source: (formData.source || 'Site web - Formulaire contact').substring(0, 100) // VARCHAR(100) NULL
  // is_read, is_starred, is_archived, created_at, updated_at ont des valeurs par défaut
};
```

### 2. Validation ajoutée
- Vérification des champs obligatoires avant envoi
- Limitation des longueurs selon votre schéma
- Messages d'erreur plus détaillés

### 3. Politique RLS mise à jour
La politique Supabase valide maintenant les champs requis :

```sql
CREATE POLICY "Allow public insert on contact_messages" 
ON contact_messages 
FOR INSERT 
TO anon 
WITH CHECK (
  name IS NOT NULL AND 
  email IS NOT NULL AND 
  subject IS NOT NULL AND 
  message IS NOT NULL AND
  LENGTH(TRIM(name)) > 0 AND
  LENGTH(TRIM(email)) > 0 AND
  LENGTH(TRIM(message)) > 0
);
```

## 🔧 Étapes de Test

### 1. Appliquer les politiques Supabase
Exécutez dans le SQL Editor de Supabase :

```sql
-- Supprimer l'ancienne politique si elle existe
DROP POLICY IF EXISTS "Allow public insert on contact_messages" ON contact_messages;

-- Activer RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Nouvelle politique avec validation
CREATE POLICY "Allow public insert on contact_messages" 
ON contact_messages 
FOR INSERT 
TO anon 
WITH CHECK (
  name IS NOT NULL AND 
  email IS NOT NULL AND 
  subject IS NOT NULL AND 
  message IS NOT NULL AND
  LENGTH(TRIM(name)) > 0 AND
  LENGTH(TRIM(email)) > 0 AND
  LENGTH(TRIM(message)) > 0
);
```

### 2. Tester le formulaire
1. Ouvrez la console du navigateur (F12)
2. Remplissez le formulaire de contact
3. Cliquez sur "Envoyer"
4. Vérifiez les logs dans la console

### 3. Vérifier dans Supabase
1. Allez dans Table Editor > contact_messages
2. Le nouveau message devrait apparaître

## 🚨 Messages d'Erreur Possibles

### "Les champs nom, email et message sont obligatoires"
- **Cause** : Un champ requis est vide
- **Solution** : Vérifiez que tous les champs obligatoires sont remplis

### "new row violates row-level security policy"
- **Cause** : La politique RLS bloque l'insertion
- **Solution** : Vérifiez que la nouvelle politique est appliquée

### "duplicate key value violates unique constraint"
- **Cause** : Tentative d'insertion d'un doublon
- **Solution** : Vérifiez s'il y a des contraintes uniques sur votre table

### "value too long for type character varying(X)"
- **Cause** : Un champ dépasse la limite de caractères
- **Solution** : L'API tronque maintenant automatiquement

## 🔍 Debug Avancé

### Activer les logs détaillés
Ajoutez ceci temporairement dans `contact.js` :

```javascript
console.log('Données avant envoi:', contactData);
console.log('Longueurs:', {
  name: contactData.name?.length,
  email: contactData.email?.length,
  subject: contactData.subject?.length,
  message: contactData.message?.length
});
```

### Tester directement dans Supabase
Testez l'insertion manuelle dans SQL Editor :

```sql
INSERT INTO contact_messages (name, email, subject, message, source)
VALUES ('Test User', 'test@example.com', 'Test Subject', 'Test message', 'Test');
```

### Vérifier les permissions
```sql
-- Vérifier les politiques actives
SELECT * FROM pg_policies WHERE tablename = 'contact_messages';

-- Vérifier la structure de la table
\d contact_messages;
```

## 📞 Si le problème persiste

1. **Copiez l'erreur exacte** de la console
2. **Vérifiez les logs Supabase** : Dashboard > Logs > API
3. **Testez avec des données minimales** :
   ```javascript
   {
     name: "Test",
     email: "test@test.com", 
     subject: "Test",
     message: "Test message"
   }
   ```

---

**🎯 Avec ces corrections, votre formulaire devrait maintenant fonctionner parfaitement !**
