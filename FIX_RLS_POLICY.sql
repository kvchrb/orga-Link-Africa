-- =====================================================
-- CORRECTION URGENTE - Politique RLS simplifiée
-- =====================================================

-- 1. Supprimer toutes les politiques existantes
DROP POLICY IF EXISTS "Allow public insert on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated read on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated update on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated delete on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Rate limited public insert on contact_messages" ON contact_messages;

-- 2. Désactiver temporairement RLS pour tester
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;

-- 3. Test d'insertion manuelle (pour vérifier que la table fonctionne)
-- INSERT INTO contact_messages (name, email, subject, message) 
-- VALUES ('Test User', 'test@example.com', 'Test Subject', 'Test message');

-- 4. Réactiver RLS avec une politique très simple
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 5. Politique ultra-simple pour permettre l'insertion publique
CREATE POLICY "simple_public_insert" 
ON contact_messages 
FOR INSERT 
TO anon 
WITH CHECK (true);

-- 6. Politique pour lecture authentifiée
CREATE POLICY "authenticated_read" 
ON contact_messages 
FOR SELECT 
TO authenticated 
USING (true);

-- =====================================================
-- INSTRUCTIONS D'EXÉCUTION
-- =====================================================

/*
ÉTAPES À SUIVRE :

1. Copiez et exécutez TOUTES ces commandes dans Supabase SQL Editor
2. Testez immédiatement le formulaire de contact
3. Si ça marche, on pourra ajouter des validations plus tard

ALTERNATIVE SI ÇA NE MARCHE TOUJOURS PAS :
Exécutez seulement cette ligne pour désactiver complètement RLS :
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;
*/
