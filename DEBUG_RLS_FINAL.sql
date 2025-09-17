-- DEBUG COMPLET - Le problème persiste malgré la politique RLS
-- Testons plusieurs approches pour identifier le vrai problème

-- 1. DÉSACTIVER TEMPORAIREMENT RLS pour tester si c'est bien le problème
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;

-- 2. Tester une insertion simple
INSERT INTO contact_messages (name, email, message, subject) 
VALUES ('Test Debug', 'debug@test.com', 'Message de test', 'Test RLS');

-- 3. Si l'insertion fonctionne, le problème est bien RLS
-- Réactiver RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 4. Supprimer TOUTES les politiques existantes
DO $$ 
DECLARE 
    r RECORD;
BEGIN
    FOR r IN (SELECT policyname FROM pg_policies WHERE tablename = 'contact_messages') 
    LOOP
        EXECUTE 'DROP POLICY IF EXISTS "' || r.policyname || '" ON contact_messages';
    END LOOP;
END $$;

-- 5. Créer UNE SEULE politique très permissive pour tester
CREATE POLICY "test_insert_policy"
ON contact_messages
FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);

-- 6. Alternative: Créer une politique spécifique pour INSERT seulement
DROP POLICY IF EXISTS "test_insert_policy" ON contact_messages;

CREATE POLICY "allow_anon_insert"
ON contact_messages
FOR INSERT
TO anon
WITH CHECK (true);

-- 7. Vérifier que la politique est bien créée
SELECT 
    schemaname, 
    tablename, 
    policyname, 
    permissive, 
    roles, 
    cmd, 
    qual, 
    with_check
FROM pg_policies 
WHERE tablename = 'contact_messages';

-- 8. Tester l'insertion avec les mêmes données que votre app
INSERT INTO contact_messages (name, email, phone, company, subject, message, source) 
VALUES (
    'Test User', 
    'test@example.com', 
    '+221123456789', 
    'Test Company', 
    'Nouveau message depuis le site web', 
    'Ceci est un message de test', 
    'Site web - LinkAfrica'
);
