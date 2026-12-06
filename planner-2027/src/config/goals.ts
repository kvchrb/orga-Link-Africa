import type { GoalsState, MonthGoal, Week } from '../types';

// ─────────────────────────────────────────────────────────────
// 12 objectifs mensuels pré-remplis — ÉDITABLE
// Thème + objectif pro + objectif perso + sous-tâches par semaine.
// L'utilisateur modifie ensuite statuts et cases dans l'app.
// ─────────────────────────────────────────────────────────────

export const MONTH_NAMES = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
] as const;

export const MONTH_SHORT = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc',
] as const;

interface Seed {
  theme: string;
  pro: string;
  perso: string;
  /** 4 semaines, 1 à 3 tâches chacune. */
  weeks: [string[], string[], string[], string[]];
}

const SEEDS: Seed[] = [
  {
    theme: 'Fondations',
    pro: 'Poser les bases : routines, outils et systèmes',
    perso: 'Installer la discipline du réveil 5h30',
    weeks: [
      ['Écrire la vision 2027', 'Mettre en place le Planner'],
      ['Rôder la routine matinale 7j/7', 'Lister les 3 projets clés'],
      ['Préparer les outils (compta, templates)'],
      ['Premier bilan mensuel + ajustements'],
    ],
  },
  {
    theme: 'The Circle',
    pro: 'Lancer et structurer The Circle',
    perso: 'Créer du lien dans la communauté',
    weeks: [
      ["Définir l'offre et le format"],
      ['Produire les 4 premiers contenus'],
      ['Ouvrir les inscriptions', 'Communiquer le lancement'],
      ['Première session + recueillir les retours'],
    ],
  },
  {
    theme: 'Bot WhatsApp',
    pro: 'Mettre le bot WhatsApp en production',
    perso: 'Apprendre en construisant',
    weeks: [
      ['Cahier des charges + choix de la stack'],
      ['MVP conversationnel'],
      ['Intégration & tests'],
      ['Mise en ligne + premiers utilisateurs'],
    ],
  },
  {
    theme: 'Anglais',
    pro: 'Passer un cap en anglais professionnel',
    perso: 'Parler sans bloquer',
    weeks: [
      ['Test de niveau + objectif clair'],
      ['30 min/jour (shadowing)'],
      ['Conversations hebdomadaires'],
      ['Évaluation + certification visée'],
    ],
  },
  {
    theme: 'Vibe with Charbel',
    pro: 'Développer la marque perso / la chaîne',
    perso: 'Assumer ma voix publiquement',
    weeks: [
      ['Concept & ligne éditoriale'],
      ['Tourner les 4 premiers épisodes'],
      ['Publication + promotion'],
      ["Analyser l'audience"],
    ],
  },
  {
    theme: 'Bilan S1',
    pro: 'Faire le point sur le S1 et réaligner',
    perso: 'Célébrer les victoires',
    weeks: [
      ['Revue des KPIs du semestre'],
      ['Ce qui marche / ne marche pas'],
      ['Replanifier le S2'],
      ['Repos + recharge'],
    ],
  },
  {
    theme: 'Agents IA',
    pro: 'Construire un agent IA utile et vendable',
    perso: 'Monter en compétence sur l’IA',
    weeks: [
      ["Choisir le cas d'usage"],
      ['Prototype fonctionnel'],
      ['Itération + démo'],
      ["Packaging de l'offre"],
    ],
  },
  {
    theme: 'Projet étranger',
    pro: "Avancer le projet à l'international",
    perso: 'Ouvrir le champ des possibles',
    weeks: [
      ['Recherche marché / pays'],
      ['Contacts & réseau'],
      ['Dossier / proposition'],
      ["Plan d'action concret"],
    ],
  },
  {
    theme: 'Freelance',
    pro: 'Signer des missions freelance',
    perso: 'Valoriser mon travail',
    weeks: [
      ['Portfolio + offres prêtes'],
      ['Prospection (20 contacts)'],
      ['Propositions envoyées'],
      ['Première(s) signature(s)'],
    ],
  },
  {
    theme: 'The Circle',
    pro: 'Faire grandir The Circle (v2)',
    perso: 'Fidéliser la communauté',
    weeks: [
      ['Bilan de la v1'],
      ['Nouvelle offre / format'],
      ['Campagne de relance'],
      ['Nouvelle cohorte'],
    ],
  },
  {
    theme: 'Ventes',
    pro: 'Pousser les ventes à fond',
    perso: "Être à l'aise avec la vente",
    weeks: [
      ['Objectif chiffré clair'],
      ['Tunnel de vente prêt'],
      ['Campagne + relances'],
      ['Closing + bilan'],
    ],
  },
  {
    theme: 'Bilan 2027',
    pro: 'Clôturer 2027 et préparer 2028',
    perso: 'Gratitude + repos',
    weeks: [
      ['Bilan annuel complet'],
      ['Chiffres & apprentissages'],
      ['Vision 2028'],
      ['Repos + fêtes'],
    ],
  },
];

function buildWeeks(month: number, seed: Seed): Week[] {
  return seed.weeks.map((tasks, w) => ({
    index: w + 1,
    tasks: tasks.map((label, t) => ({
      id: `m${month}-w${w + 1}-t${t + 1}`,
      label,
      done: false,
    })),
  }));
}

export function defaultGoals(): GoalsState {
  return SEEDS.map((seed, month): MonthGoal => ({
    month,
    theme: seed.theme,
    pro: seed.pro,
    perso: seed.perso,
    status: 'a_faire',
    weeks: buildWeeks(month, seed),
  }));
}

export const GOAL_STATUS_LABEL = {
  a_faire: 'À faire',
  en_cours: 'En cours',
  atteint: 'Atteint',
  rate: 'Raté',
} as const;
