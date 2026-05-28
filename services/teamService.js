import { supabase } from './supabase';

export const MAX_TEAM_SIZE = 6;

function ensureClient() {
  if (!supabase) throw new Error('Supabase não configurado');
}

export async function fetchTeam(userId) {
  ensureClient();
  const { data, error } = await supabase
    .from('team_slots')
    .select('slot_index, pokemon_id')
    .eq('user_id', userId)
    .order('slot_index', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function addToTeam(userId, pokemonId) {
  const existing = await fetchTeam(userId);

  if (existing.length >= MAX_TEAM_SIZE) {
    throw new Error('TEAM_FULL');
  }

  if (existing.some((slot) => slot.pokemon_id === pokemonId)) {
    throw new Error('DUPLICATE');
  }

  const usedIndexes = existing.map((s) => s.slot_index);
  let slotIndex = 0;
  while (usedIndexes.includes(slotIndex) && slotIndex < MAX_TEAM_SIZE) {
    slotIndex += 1;
  }

  const { data, error } = await supabase
    .from('team_slots')
    .insert({
      user_id: userId,
      pokemon_id: pokemonId,
      slot_index: slotIndex,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function removeFromTeam(userId, pokemonId) {
  const { error } = await supabase
    .from('team_slots')
    .delete()
    .eq('user_id', userId)
    .eq('pokemon_id', pokemonId);

  if (error) throw error;
}

export function mapTeamError(code) {
  if (code === 'TEAM_FULL') return 'Seu time já está completo (6/6).';
  if (code === 'DUPLICATE') return 'Este Pokémon já está no seu time.';
  return 'Não foi possível atualizar o time.';
}
