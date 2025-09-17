# Solution définitive pour le problème RLS

## Le problème
Malgré la politique RLS correcte, l'erreur persiste : "new row violates row-level security policy"

## Diagnostic étape par étape

### Étape 1: Tester sans RLS
Exécutez dans Supabase SQL Editor :
```sql
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;
```
Puis testez votre formulaire. Si ça marche, le problème est bien RLS.

### Étape 2: Réactiver RLS et nettoyer
```sql
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Supprimer toutes les politiques
DO $$ 
DECLARE 
    r RECORD;
BEGIN
    FOR r IN (SELECT policyname FROM pg_policies WHERE tablename = 'contact_messages') 
    LOOP
        EXECUTE 'DROP POLICY IF EXISTS "' || r.policyname || '" ON contact_messages';
    END LOOP;
END $$;
```

### Étape 3: Créer une politique ultra-simple
```sql
CREATE POLICY "allow_all_anon"
ON contact_messages
FOR ALL
TO anon
USING (true)
WITH CHECK (true);
```

### Étape 4: Vérifier la clé API
Dans votre `supabaseClient.js`, assurez-vous d'utiliser la clé `anon` et non la clé `service_role`.

### Étape 5: Alternative - Utiliser une fonction Edge
Si RLS continue de poser problème, créez une fonction Edge Supabase qui contourne RLS :

```sql
CREATE OR REPLACE FUNCTION insert_contact_message(
  p_name text,
  p_email text,
  p_phone text,
  p_company text,
  p_subject text,
  p_message text,
  p_source text
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result json;
BEGIN
  INSERT INTO contact_messages (name, email, phone, company, subject, message, source)
  VALUES (p_name, p_email, p_phone, p_company, p_subject, p_message, p_source)
  RETURNING to_json(contact_messages.*) INTO result;
  
  RETURN result;
END;
$$;
```

Puis modifiez votre API pour appeler cette fonction au lieu d'INSERT direct.
