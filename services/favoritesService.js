import { supabase } from './supabase';

function ensureClient() {
  if (!supabase) throw new Error('Supabase não configurado');
}

export async function fetchFavorites(userId) {
  ensureClient();
  const { data, error } = await supabase
    .from('favorites')
    .select('pokemon_id, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function addFavorite(userId, pokemonId) {
  const { data, error } = await supabase
    .from('favorites')
    .insert({ user_id: userId, pokemon_id: pokemonId })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function removeFavorite(userId, pokemonId) {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('pokemon_id', pokemonId);

  if (error) throw error;
}
