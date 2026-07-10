const { createClient } = require('@supabase/supabase-js');

const normalizeSupabaseUrl = (url) => {
  if (!url) return url;

  let normalizedUrl = url.trim();
  normalizedUrl = normalizedUrl.replace(/\/+$/, '');
  normalizedUrl = normalizedUrl.replace(/\/rest\/v1\/?$/i, '');

  return normalizedUrl;
};

const supabaseUrl = normalizeSupabaseUrl(process.env.SUPABASE_URL);
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Les variables d\'environnement SUPABASE_URL et SUPABASE_ANON_KEY sont requises');
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = { supabase };
