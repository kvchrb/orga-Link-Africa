# Mise en production sur Vercel: Front + Backend (Serverless)

Ce document explique clairement les changements apportés, le rôle de chaque fichier, et comment déployer/faire tourner l'application en local et en production.

## Objectif
- **Unifier** le frontend (Vite) et le backend (Express) sur Vercel.
- **Supprimer** la dépendance à `http://localhost:3001` en production.
- **Exposer** le backend comme API serverless Vercel sur le même domaine que le frontend (`/api/*`).

---

## Fichiers ajoutés/modifiés

- **`backend/app.js`**
  - Rôle: Déclare l'application Express **sans** l'écouter sur un port.
  - Contient middlewares et routes:
    - `/api/articles`, `/api/best-sellers`, `/api/contact-messages`, `/api/bureaux`.
  - Utilisé à la fois par le serveur local et la fonction serverless Vercel.

- **`backend/server.js`** (modifié)
  - Rôle: Lancer le backend **en local uniquement**.
  - Importe `app` depuis `backend/app.js` puis fait `app.listen(PORT)`.
  - Utile pour le dev local: `node backend/server.js` (ou `npm start` si script).

- **`api/index.js`** (nouveau)
  - Rôle: Point d'entrée **serverless Vercel**.
  - Wrappe l'app Express avec `serverless-http` et expose toutes les routes `/api/*`.

- **`api/[...path].js`** (nouveau)
  - Rôle: Catch-all serverless pour toutes les variations de chemins `/api/*`.
  - Assure que toute route ajoutée côté Express marche directement sur Vercel.

- **`vercel.json`** (modifié)
  - Avant: Toutes les routes étaient réécrites vers `/` (SPA), bloquant `/api/*`.
  - Maintenant: `"/((?!api).*)"` → `/` afin de **laisser** les routes `/api/*` à la fonction serverless.

- **`package.json`** (modifié)
  - Ajout des dépendances pour l'API serverless:
    - `express`, `cors`, `serverless-http`.
  - Les scripts front (Vite) sont inchangés.

- **Clients API front** (modifiés)
  - `src/api/articlesApi.js`, `src/api/bestSellerApi.js`, `src/api/contactApi.js`:
    - Base URL: `const API_URL = import.meta.env?.VITE_API_URL || '/api'`.
    - En production (Vercel), sans config supplémentaire, les appels pointent vers le **même domaine** `/api/...` (backend serverless).
    - En local, vous pouvez définir `VITE_API_URL=http://localhost:3001/api` si vous lancez le backend localement.

---

## Variables d'environnement nécessaires

- **Côté Backend (sur Vercel)**
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY`
  - Ces variables sont lues dans `backend/config/supabase.js`.

- **Côté Front (optionnel)**
  - `VITE_API_URL` (ex: `https://api.mondomaine.com/api`).
  - Non requis si vous utilisez `/api` (même domaine) en production.

---

## Déploiement sur Vercel

1. Pousser les changements sur GitHub.
2. Sur le projet Vercel:
   - Définir `SUPABASE_URL` et `SUPABASE_ANON_KEY` dans l'onglet Environnement.
   - Optionnel: définir `VITE_API_URL` si vous ciblez un autre domaine pour l'API.
3. Déployer. Vercel va:
   - Servir le frontend (build Vite → `dist/`).
   - Exposer les routes serverless via `api/` (même domaine).

URLs à tester après déploiement:
- `https://<votre-site>.vercel.app/api/articles`
- `https://<votre-site>.vercel.app/api/best-sellers`
- `https://<votre-site>.vercel.app/api/bureaux`

---

## Développement local

- **Frontend**: à la racine
```bash
npm install
npm run dev
```

- **Backend**: en mode local (si besoin de le lancer séparément)
```bash
# À la racine (les deps backend sont déjà présentes via package.json racine)
node backend/server.js
# ou ajoutez un script npm "start": "node backend/server.js" si vous préférez
```

- **Base URL côté front en local** (deux options):
  - Option A (recommandée pour serverless-like): garder la base `/api` et configurer un proxy Vite si nécessaire.
  - Option B: définir `VITE_API_URL=http://localhost:3001/api` dans un fichier `.env` du frontend (non commité) et redémarrer `npm run dev`.

---

## Pourquoi cela corrige vos erreurs

- En production, le frontend n’essaie plus d’appeler `http://localhost:3001`.
- Les routes `/api/*` sont maintenant gérées par la fonction serverless sur Vercel, donc le backend est **automatiquement** disponible.
- Les clients front utilisent `/api` par défaut, ce qui fonctionne à la fois en production (même domaine) et en local (si vous avez un proxy ou `VITE_API_URL`).

---

## Dépannage

- **404 sur /api/**: vérifier `vercel.json` (réécriture excluant `api`).
- **401/403 Supabase**: vérifier les policies RLS pour `articles` et `best_seller_sections`.
- **Erreurs backend**: ouvrir les logs Vercel Functions et confirmer que `SUPABASE_URL` et `SUPABASE_ANON_KEY` sont bien définies.
- **CORS**: le serverless Express active `cors()`. Si vous ciblez un autre domaine API que le front, ajustez la config CORS si nécessaire.

---

## Résumé
- Le backend Express est packagé en **serverless** (dossier `api/`) pour Vercel.
- Les clients front consomment `/api` par défaut, plus de `localhost` en prod.
- Les variables Supabase doivent être posées côté Vercel pour que les requêtes vers la base marchent.
