import { SUPABASE_ANON_KEY, SUPABASE_URL } from './supabaseConfig.js';

export function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

async function request(path, options = {}) {
  if (!isSupabaseConfigured()) {
    throw new Error('Uzupełnij SUPABASE_URL i SUPABASE_ANON_KEY w js/supabaseConfig.js.');
  }

  const response = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Supabase zwrócił ${response.status}: ${details}`);
  }

  return response;
}

export async function fetchEvents() {
  const response = await request(
    'dookola_kola_events?select=id,title,category,starts_at,location&starts_at=gte.' +
    `${encodeURIComponent(new Date().toISOString())}&order=starts_at.asc`
  );
  return response.json();
}

export async function submitSuggestion(message, isAnonymous) {
  await request('dookola_kola_suggestions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    },
    body: JSON.stringify({ message, is_anonymous: isAnonymous })
  });
}
