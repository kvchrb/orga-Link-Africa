-- Script complet pour recréer la table contact_messages avec les bonnes politiques RLS
-- Supprime et recrée tout proprement

-- 1. Supprimer la table existante (attention: supprime toutes les données!)
DROP TABLE IF EXISTS public.contact_messages CASCADE;

-- 2. Recréer la table avec la structure exacte pour contact.js
CREATE TABLE public.contact_messages (
  id bigserial NOT NULL,
  name character varying(100) NOT NULL,
  email character varying(255) NOT NULL,
  phone character varying(20) NULL,
  company character varying(100) NULL,
  subject character varying(255) NOT NULL,
  message text NOT NULL,
  source character varying(100) NULL DEFAULT 'Site web - Formulaire contact'::character varying,
  is_read boolean NULL DEFAULT false,
  is_starred boolean NULL DEFAULT false,
  is_archived boolean NULL DEFAULT false,
  created_at timestamp with time zone NULL DEFAULT now(),
  updated_at timestamp with time zone NULL DEFAULT now(),
  CONSTRAINT contact_messages_pkey PRIMARY KEY (id)
) TABLESPACE pg_default;

-- 3. Activer RLS sur la nouvelle table
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- 4. Politique pour permettre l'insertion aux utilisateurs anonymes (grand public)
CREATE POLICY "allow_anon_insert_contact_messages"
ON public.contact_messages
FOR INSERT
TO anon
WITH CHECK (true);

-- 5. Politique pour permettre la lecture aux utilisateurs authentifiés (admin)
CREATE POLICY "allow_authenticated_select_contact_messages"
ON public.contact_messages
FOR SELECT
TO authenticated
USING (true);

-- 6. Politique pour permettre la mise à jour aux utilisateurs authentifiés (admin)
CREATE POLICY "allow_authenticated_update_contact_messages"
ON public.contact_messages
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- 7. Politique pour permettre la suppression aux utilisateurs authentifiés (admin)
CREATE POLICY "allow_authenticated_delete_contact_messages"
ON public.contact_messages
FOR DELETE
TO authenticated
USING (true);

-- 8. Bloquer explicitement les opérations non autorisées pour anon
CREATE POLICY "deny_anon_select_contact_messages"
ON public.contact_messages
FOR SELECT
TO anon
USING (false);

CREATE POLICY "deny_anon_update_contact_messages"
ON public.contact_messages
FOR UPDATE
TO anon
USING (false);

CREATE POLICY "deny_anon_delete_contact_messages"
ON public.contact_messages
FOR DELETE
TO anon
USING (false);

-- 9. Vérifier les politiques créées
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
WHERE tablename = 'contact_messages'
ORDER BY cmd, roles;

-- 10. Test d'insertion pour vérifier que ça fonctionne
INSERT INTO public.contact_messages (name, email, phone, company, subject, message, source) 
VALUES (
    'Test User', 
    'test@linkafrica.com', 
    '+221123456789', 
    'Test Company', 
    'Nouveau message depuis le site web', 
    'Ceci est un message de test depuis le formulaire public', 
    'Site web - LinkAfrica'
);

-- 11. Vérifier l'insertion
SELECT * FROM public.contact_messages WHERE name = 'Test User';
