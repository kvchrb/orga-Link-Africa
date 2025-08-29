// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ykibiehehuetucrsfvko.supabase.co'; // Mets l'URL de ton projet Supabase
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlraWJpZWhlaHVldHVjcnNmdmtvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0NzA2NjYsImV4cCI6MjA3MjA0NjY2Nn0.Q4F5ly7lcmQvtdHwKorJQ0nHN4zO5N2RaVu23TgLmqY'; // Mets ta clé anonyme

export const supabase = createClient(supabaseUrl, supabaseAnonKey);