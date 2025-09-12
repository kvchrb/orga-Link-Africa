# 🔐 Guide de Configuration Supabase - Accès Public

## 🎯 Objectif
Permettre aux utilisateurs non authentifiés d'envoyer des messages de contact via le formulaire web.

## 📋 Étapes de Configuration

### 1. Accéder au Dashboard Supabase
1. Connectez-vous à [supabase.com](https://supabase.com)
2. Sélectionnez votre projet LinkAfrica2
3. Allez dans **SQL Editor** (dans le menu de gauche)

### 2. Exécuter les Politiques RLS

Copiez et exécutez ces commandes **une par une** :

#### Étape 1 : Activer RLS
```sql
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
```

#### Étape 2 : Permettre l'insertion publique
```sql
CREATE POLICY "Allow public insert on contact_messages" 
ON contact_messages 
FOR INSERT 
TO anon 
WITH CHECK (true);
```

#### Étape 3 : Restreindre la lecture aux utilisateurs authentifiés
```sql
CREATE POLICY "Allow authenticated read on contact_messages" 
ON contact_messages 
FOR SELECT 
TO authenticated 
USING (true);
```

### 3. Vérification

Exécutez cette commande pour vérifier que les politiques sont actives :

```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd
FROM pg_policies 
WHERE tablename = 'contact_messages';
```

Vous devriez voir :
- ✅ `Allow public insert on contact_messages` pour le rôle `anon`
- ✅ `Allow authenticated read on contact_messages` pour le rôle `authenticated`

## 🔒 Sécurité Garantie

### Ce que peuvent faire les utilisateurs NON authentifiés :
- ✅ **INSERT** : Envoyer des messages de contact
- ❌ **SELECT** : Lire les messages existants
- ❌ **UPDATE** : Modifier les messages
- ❌ **DELETE** : Supprimer les messages

### Ce que peuvent faire les utilisateurs authentifiés :
- ✅ **SELECT** : Lire tous les messages
- ✅ **UPDATE** : Modifier les messages
- ✅ **DELETE** : Supprimer les messages
- ✅ **INSERT** : Créer de nouveaux messages

## 🚀 Test de Fonctionnement

### 1. Test depuis votre site web
1. Allez sur votre formulaire de contact
2. Remplissez les champs
3. Cliquez sur "Envoyer"
4. Vérifiez dans la console du navigateur : pas d'erreur d'authentification

### 2. Vérification dans Supabase
1. Allez dans **Table Editor** > `contact_messages`
2. Vous devriez voir le nouveau message apparaître

## ⚡ Configuration Avancée (Optionnel)

### Rate Limiting - Maximum 5 messages par email/heure

Si vous voulez limiter le spam, remplacez la politique d'insertion par :

```sql
-- Supprimer l'ancienne politique
DROP POLICY "Allow public insert on contact_messages" ON contact_messages;

-- Créer la nouvelle avec rate limiting
CREATE POLICY "Rate limited public insert on contact_messages" 
ON contact_messages 
FOR INSERT 
TO anon 
WITH CHECK (
  (SELECT COUNT(*) 
   FROM contact_messages 
   WHERE email = NEW.email 
   AND created_at > NOW() - INTERVAL '1 hour') < 5
);
```

### Validation des données

Pour ajouter des validations, vous pouvez créer des contraintes :

```sql
-- Email valide
ALTER TABLE contact_messages 
ADD CONSTRAINT valid_email 
CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Message non vide
ALTER TABLE contact_messages 
ADD CONSTRAINT message_not_empty 
CHECK (LENGTH(TRIM(message)) > 0);

-- Nom minimum 2 caractères
ALTER TABLE contact_messages 
ADD CONSTRAINT name_min_length 
CHECK (LENGTH(TRIM(name)) >= 2);
```

## 🛠️ Dépannage

### Erreur "new row violates row-level security policy"
- ✅ Vérifiez que RLS est activé
- ✅ Vérifiez que la politique d'insertion existe
- ✅ Vérifiez que le rôle `anon` a les permissions

### Erreur "permission denied for table contact_messages"
- ✅ Vérifiez les permissions de la table
- ✅ Assurez-vous que la clé API utilisée est correcte

### Messages non visibles dans le dashboard
- ✅ Connectez-vous avec un compte authentifié
- ✅ Vérifiez la politique de lecture

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez les logs Supabase** : Dashboard > Logs
2. **Testez les politiques** : SQL Editor > Test queries
3. **Consultez la documentation** : [Supabase RLS Docs](https://supabase.com/docs/guides/auth/row-level-security)

---

**🎉 Une fois configuré, votre formulaire de contact fonctionnera parfaitement pour tous les visiteurs !**
