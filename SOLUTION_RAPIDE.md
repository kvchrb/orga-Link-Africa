# 🚨 SOLUTION RAPIDE - Erreur RLS

## 🔥 Action Immédiate

**Exécutez cette commande dans Supabase SQL Editor :**

```sql
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;
```

Cette commande désactive complètement la sécurité RLS et permettra l'insertion immédiate.

## 📋 Étapes Complètes

### 1. Ouvrez Supabase Dashboard
- Allez sur [supabase.com](https://supabase.com)
- Sélectionnez votre projet
- Cliquez sur **SQL Editor**

### 2. Exécutez le script de correction
Copiez-collez et exécutez :

```sql
-- Supprimer toutes les politiques problématiques
DROP POLICY IF EXISTS "Allow public insert on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated read on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated update on contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated delete on contact_messages" ON contact_messages;

-- Désactiver RLS temporairement
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;
```

### 3. Testez immédiatement
- Retournez sur votre site
- Remplissez le formulaire de contact
- Cliquez sur "Envoyer"
- ✅ Ça devrait marcher maintenant !

### 4. Vérifiez dans Supabase
- Allez dans **Table Editor** > `contact_messages`
- Votre message devrait apparaître

## 🔐 Réactiver la sécurité (plus tard)

Une fois que ça marche, vous pourrez réactiver une sécurité simple :

```sql
-- Réactiver RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Politique simple
CREATE POLICY "allow_insert" ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "allow_read" ON contact_messages FOR SELECT TO authenticated USING (true);
```

## ⚡ Test Rapide

Si vous voulez tester manuellement dans Supabase :

```sql
INSERT INTO contact_messages (name, email, subject, message) 
VALUES ('Test User', 'test@example.com', 'Test', 'Message de test');
```

---

**🎯 Avec RLS désactivé, votre formulaire fonctionnera immédiatement !**
