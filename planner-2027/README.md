# Planner 2027

> _Pas de limites, juste l'audace._

Mini web app **100 % en français** pour suivre ton année : **habitudes, budget, objectifs et emploi du temps**.
Pensée **mobile-first**, installable comme une app (**PWA**), et **sans backend** : toutes tes données restent sur ton téléphone/navigateur (`localStorage`).

---

## ✨ Fonctionnalités

| Onglet | Contenu |
|---|---|
| **Aujourd'hui** | Date du jour, compteur `J-xx avant la fin de 2027`, programme du jour (bloc en cours mis en évidence), checklist des habitudes, anneau de progression, bilan du jour. |
| **Habitudes** | Heatmap calendrier mensuel (intensité = % d'habitudes faites), série en cours 🔥 et meilleure série 🏆 par habitude, ajout / renommage / suppression. |
| **Budget** | Transactions (revenu / dépense / épargne), résumé du mois (revenus, dépenses, épargne, reste à vivre), objectif d'épargne mensuel avec barre de progression. Devise **FCFA** (`150 000 FCFA`). |
| **Objectifs** | 12 objectifs mensuels pré-remplis (thème + pro + perso), statut (À faire / En cours / Atteint / Raté), sous-tâches cochables par semaine (S1–S4). |
| **Stats** | 4 KPI (habitudes, épargne cumulée, objectifs atteints, jours restants), courbe habitudes + épargne, barres revenus vs dépenses. |

- 🌙 **Thème sombre** (`#0a0a0a`) + accent **turquoise** (`#2dd4bf`) avec léger effet _glow_.
- 💾 **Export / Import JSON** pour sauvegarder et restaurer tes données (bouton ⚙️ en haut à droite).
- 🧪 **Données de démo** activables/désactivables depuis les Réglages.
- 📱 **Installable** sur l'écran d'accueil (Android/iOS) et utilisable **hors-ligne**.

---

## 🛠️ Stack

- **React 18** + **Vite 5** + **TypeScript**
- **Tailwind CSS 3**
- **Recharts** (graphiques)
- **vite-plugin-pwa** (manifest + service worker)
- **Aucun backend**, aucune base de données, aucune donnée envoyée en ligne.

---

## 🚀 Lancer en local

> Pré-requis : **Node.js ≥ 18**.

```bash
cd planner-2027
npm install        # installe les dépendances
npm run dev        # démarre le serveur de dev (http://localhost:5173)
```

Autres commandes :

```bash
npm run build      # build de production -> dossier dist/
npm run preview    # prévisualise le build de production
npm run lint       # vérifie les types (tsc --noEmit)
```

> ℹ️ La PWA (installation + hors-ligne) ne s'active que sur le **build de production**
> (`npm run build` puis `npm run preview`), pas en mode `dev`.

---

## 📦 Déploiement

Le projet est 100 % statique : n'importe quel hébergeur de fichiers convient.

### Vercel

1. Pousse le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) → **New Project** → importe le repo.
3. Réglages :
   - **Root Directory** : `planner-2027`
   - **Framework Preset** : `Vite`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
4. **Deploy**. ✅

Ou en CLI :

```bash
cd planner-2027
npm i -g vercel
vercel        # suivre les questions, Output = dist
```

### Netlify

- **Base directory** : `planner-2027`
- **Build command** : `npm run build`
- **Publish directory** : `planner-2027/dist`

Ou via `netlify.toml` à la racine de `planner-2027` :

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Ou en CLI :

```bash
cd planner-2027
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## ⚙️ Personnalisation (fichiers éditables)

Tout ce qui est « pré-rempli » se modifie dans `src/config/` :

| Fichier | À quoi ça sert |
|---|---|
| `src/config/schedule.ts` | **Emploi du temps type** (Lun–Ven, Sam, Dim) + bloc business selon le jour. |
| `src/config/habits.ts` | Les 6 **habitudes par défaut**. |
| `src/config/goals.ts` | Les **12 objectifs mensuels** (thème, pro, perso, sous-tâches). |
| `src/config/budget.ts` | **Catégories** de revenus/dépenses + objectif d'épargne par défaut. |
| `src/config/demo.ts` | Les **données de démo**. |

Couleurs & thème : `tailwind.config.js` et `src/index.css`.

---

## 🗂️ Structure

```
src/
├── config/     # données éditables (emploi du temps, habitudes, objectifs, budget, démo)
├── types/      # modèles TypeScript
├── lib/        # dates (FR, J-xx), format FCFA, calculs, sauvegarde JSON, localStorage
├── hooks/      # useLocalStorage
├── store/      # store central (contexte React, 1 clé localStorage par module)
├── components/ # layout (header, barre d'onglets, réglages) + UI (anneau, sheet, icônes)
└── modules/    # today · habits · budget · goals · stats
```

---

## 🔒 Confidentialité

Aucune donnée ne quitte ton appareil. Pense à **exporter régulièrement en JSON**
(bouton ⚙️) : vider le cache du navigateur ou désinstaller la PWA efface les données locales.
