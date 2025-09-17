# Instructions pour configurer les politiques RLS Supabase

## Étapes à suivre dans le dashboard Supabase :

### 1. Accéder à l'éditeur SQL
- Connectez-vous à votre dashboard Supabase
- Allez dans l'onglet **SQL Editor**

### 2. Exécuter le script de politiques
Copiez et exécutez le contenu du fichier `contact_messages_policies.sql` :

```sql
-- Activer RLS sur la table contact_messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Permettre l'insertion publique (formulaire de contact)
CREATE POLICY "Permettre insertion publique contact_messages" 
ON contact_messages 
FOR INSERT 
TO public 
WITH CHECK (true);

-- Lecture pour utilisateurs authentifiés uniquement
CREATE POLICY "Lecture contact_messages pour utilisateurs authentifiés" 
ON contact_messages 
FOR SELECT 
TO authenticated 
USING (true);

-- Mise à jour pour utilisateurs authentifiés uniquement
CREATE POLICY "Mise à jour contact_messages pour utilisateurs authentifiés" 
ON contact_messages 
FOR UPDATE 
TO authenticated 
USING (true) 
WITH CHECK (true);

-- Suppression pour utilisateurs authentifiés uniquement
CREATE POLICY "Suppression contact_messages pour utilisateurs authentifiés" 
ON contact_messages 
FOR DELETE 
TO authenticated 
USING (true);
```

### 3. Vérifier les politiques
Après exécution, vérifiez que les politiques sont bien créées :

```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'contact_messages';
```

## Résultat attendu :

✅ **Public** : Peut uniquement **INSÉRER** des messages via le formulaire  
✅ **Utilisateurs authentifiés** : Peuvent **LIRE**, **MODIFIER** et **SUPPRIMER** les messages  
❌ **Public** : Ne peut PAS lire, modifier ou supprimer les messages existants

## Test du formulaire :
Après avoir appliqué ces politiques, votre formulaire de contact devrait fonctionner sans l'erreur RLS.
