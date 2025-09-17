# Solution pour l'erreur 401 et recréation de la table

## Problème identifié
- Erreur 401 : Problème d'authentification/autorisation
- Table contact_messages mal configurée pour votre architecture admin/public

## Solution complète

### 1. Exécuter le script de recréation
Exécutez `RECREER_TABLE_CONTACT_MESSAGES.sql` dans Supabase SQL Editor.

### 2. Architecture des permissions
```
┌─────────────────┬──────────┬──────────────┐
│ Opération       │ Rôle     │ Autorisé     │
├─────────────────┼──────────┼──────────────┤
│ INSERT          │ anon     │ ✅ OUI       │
│ SELECT          │ anon     │ ❌ NON       │
│ UPDATE          │ anon     │ ❌ NON       │
│ DELETE          │ anon     │ ❌ NON       │
├─────────────────┼──────────┼──────────────┤
│ SELECT          │ auth     │ ✅ OUI       │
│ UPDATE          │ auth     │ ✅ OUI       │
│ DELETE          │ auth     │ ✅ OUI       │
│ INSERT          │ auth     │ ✅ OUI       │
└─────────────────┴──────────┴──────────────┘
```

### 3. Vérification après exécution
Le script inclut un test d'insertion automatique. Si ça fonctionne, votre formulaire public devrait marcher.

### 4. Pour votre partie admin
Votre interface admin utilisera le rôle `authenticated` et pourra :
- Lire tous les messages
- Marquer comme lu/non-lu (is_read)
- Marquer comme favoris (is_starred)
- Archiver (is_archived)
- Supprimer les messages

### 5. Résolution erreur 401
L'erreur 401 vient probablement de :
- Politiques RLS mal configurées (résolu par le nouveau script)
- Clé API incorrecte (vérifiée dans supabaseClient.js)
- Tentative d'accès à des données protégées

Après exécution du script, testez immédiatement votre formulaire.
