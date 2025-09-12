-- =====================================================
-- POLITIQUES RLS POUR LA TABLE contact_messages
-- =====================================================

-- 1. Activer RLS sur la table contact_messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 2. Politique pour permettre l'insertion publique (utilisateurs non authentifiés)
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

-- 3. Politique pour permettre la lecture aux utilisateurs authentifiés seulement
CREATE POLICY "Allow authenticated read on contact_messages" 
ON contact_messages 
FOR SELECT 
TO authenticated 
USING (true);

-- 4. Politique pour permettre la mise à jour aux utilisateurs authentifiés seulement
CREATE POLICY "Allow authenticated update on contact_messages" 
ON contact_messages 
FOR UPDATE 
TO authenticated 
USING (true);

-- 5. Politique pour permettre la suppression aux utilisateurs authentifiés seulement
CREATE POLICY "Allow authenticated delete on contact_messages" 
ON contact_messages 
FOR DELETE 
TO authenticated 
USING (true);

-- =====================================================
-- POLITIQUE AVANCÉE AVEC RATE LIMITING (OPTIONNEL)
-- =====================================================

-- Politique avec limitation : maximum 5 messages par email par heure
CREATE OR REPLACE POLICY "Rate limited public insert on contact_messages" 
ON contact_messages 
FOR INSERT 
TO anon 
WITH CHECK (
  (SELECT COUNT(*) 
   FROM contact_messages 
   WHERE email = NEW.email 
   AND created_at > NOW() - INTERVAL '1 hour') < 5
);

-- =====================================================
-- VÉRIFICATION DES POLITIQUES
-- =====================================================

-- Voir toutes les politiques sur la table contact_messages
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'contact_messages';

-- =====================================================
-- INSTRUCTIONS D'EXÉCUTION
-- =====================================================

/*
ÉTAPES À SUIVRE DANS SUPABASE :

1. Connectez-vous à votre dashboard Supabase
2. Allez dans "SQL Editor"
3. Copiez et exécutez les commandes ci-dessus une par une
4. Vérifiez que les politiques sont bien créées

ALTERNATIVE SIMPLE :
Si vous voulez juste permettre l'insertion publique sans rate limiting,
exécutez seulement ces 2 commandes :

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public insert" ON contact_messages FOR INSERT TO anon WITH CHECK (true);

SÉCURITÉ :
- Les utilisateurs anonymes peuvent SEULEMENT insérer des données
- Ils ne peuvent PAS lire, modifier ou supprimer les messages existants
- Seuls les utilisateurs authentifiés peuvent gérer les messages
*/
