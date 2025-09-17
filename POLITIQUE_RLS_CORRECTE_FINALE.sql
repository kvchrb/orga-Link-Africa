-- POLITIQUE RLS CORRECTE - Basée sur votre image
-- Votre politique actuelle utilise le bon rôle "anon" mais il faut vérifier quelques points

-- 1. Vérifier que RLS est activé
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 2. Supprimer toutes les politiques existantes pour recommencer proprement
DROP POLICY IF EXISTS "Allow insert for anonymous users" ON contact_messages;
DROP POLICY IF EXISTS "Permettre insertion publique contact_messages" ON contact_messages;

-- 3. Créer la politique d'insertion pour les utilisateurs anonymes (exactement comme votre image)
CREATE POLICY "Allow insert for anonymous users"
ON public.contact_messages
FOR INSERT
TO anon
WITH CHECK (true);

-- 4. Créer les autres politiques nécessaires
CREATE POLICY "Allow select for authenticated users"
ON public.contact_messages
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow update for authenticated users"
ON public.contact_messages
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow delete for authenticated users"
ON public.contact_messages
FOR DELETE
TO authenticated
USING (true);

-- 5. Vérifier les politiques créées
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'contact_messages';

-- 6. Tester l'insertion avec une requête simple
-- INSERT INTO contact_messages (name, email, message, subject) 
-- VALUES ('Test User', 'test@example.com', 'Test message', 'Test subject');
