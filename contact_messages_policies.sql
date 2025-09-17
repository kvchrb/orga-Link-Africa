-- Politiques RLS pour la table contact_messages
-- Permet au public d'insérer des messages mais seuls les utilisateurs authentifiés peuvent lire/modifier/supprimer

-- 1. Activer RLS sur la table contact_messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 2. Politique pour permettre l'insertion publique (formulaire de contact)
CREATE POLICY "Permettre insertion publique contact_messages" 
ON contact_messages 
FOR INSERT 
TO public 
WITH CHECK (true);

-- 3. Politique pour permettre la lecture aux utilisateurs authentifiés uniquement
CREATE POLICY "Lecture contact_messages pour utilisateurs authentifiés" 
ON contact_messages 
FOR SELECT 
TO authenticated 
USING (true);

-- 4. Politique pour permettre la mise à jour aux utilisateurs authentifiés uniquement
CREATE POLICY "Mise à jour contact_messages pour utilisateurs authentifiés" 
ON contact_messages 
FOR UPDATE 
TO authenticated 
USING (true) 
WITH CHECK (true);

-- 5. Politique pour permettre la suppression aux utilisateurs authentifiés uniquement
CREATE POLICY "Suppression contact_messages pour utilisateurs authentifiés" 
ON contact_messages 
FOR DELETE 
TO authenticated 
USING (true);

-- 6. Optionnel: Politique pour empêcher la lecture publique (sécurité supplémentaire)
CREATE POLICY "Bloquer lecture publique contact_messages" 
ON contact_messages 
FOR SELECT 
TO public 
USING (false);

-- 7. Optionnel: Politique pour empêcher la mise à jour publique
CREATE POLICY "Bloquer mise à jour publique contact_messages" 
ON contact_messages 
FOR UPDATE 
TO public 
USING (false);

-- 8. Optionnel: Politique pour empêcher la suppression publique
CREATE POLICY "Bloquer suppression publique contact_messages" 
ON contact_messages 
FOR DELETE 
TO public 
USING (false);

-- Vérifier les politiques créées
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'contact_messages';
