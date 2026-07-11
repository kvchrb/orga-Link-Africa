const { createClient } = require('@supabase/supabase-js');

const normalizeSupabaseUrl = (url) => {
  if (!url) return url;

  let normalizedUrl = url.trim();
  normalizedUrl = normalizedUrl.replace(/\/+$/, '');
  normalizedUrl = normalizedUrl.replace(/\/rest\/v1\/?$/i, '');

  return normalizedUrl;
};

const supabaseUrl = normalizeSupabaseUrl(process.env.SUPABASE_URL);
// Les valeurs Vercel peuvent être collées avec un espace ou un retour à la ligne.
// Une clé contenant ces caractères fait échouer `fetch` avant même d'atteindre Supabase.
const supabaseKey = process.env.SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Les variables d\'environnement SUPABASE_URL et SUPABASE_ANON_KEY sont requises');
}

let supabaseHost;
try {
  const parsedUrl = new URL(supabaseUrl);
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error('protocole non pris en charge');
  }
  supabaseHost = parsedUrl.host;
} catch {
  throw new Error('SUPABASE_URL est invalide : utilisez uniquement l\'URL du projet, par exemple https://<project-ref>.supabase.co');
}

// Ne jamais journaliser la clé. L'hôte permet seulement de vérifier dans les
// logs Vercel que le bon projet Supabase est utilisé.
console.info('Client Supabase configuré', { host: supabaseHost, hasAnonKey: true });

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = { supabase };
