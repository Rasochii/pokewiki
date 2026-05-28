import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import * as teamService from '../services/teamService';
import { enrichPokemonList } from '../services/pokemonApi';

const TeamContext = createContext(null);

export function TeamProvider({ children }) {
  const { user } = useAuth();
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(false);

  const refreshTeam = useCallback(async () => {
    if (!user?.id) {
      setTeam([]);
      return;
    }

    setLoading(true);
    try {
      const slots = await teamService.fetchTeam(user.id);
      const ids = slots.map((s) => s.pokemon_id);
      const pokemons = await enrichPokemonList(ids);
      const ordered = slots
        .sort((a, b) => a.slot_index - b.slot_index)
        .map((slot) => pokemons.find((p) => p.id === slot.pokemon_id))
        .filter(Boolean);
      setTeam(ordered);
    } catch {
      setTeam([]);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    refreshTeam();
  }, [refreshTeam]);

  const canAdd = useCallback(
    (pokemonId) => {
      if (team.length >= teamService.MAX_TEAM_SIZE) return false;
      return !team.some((p) => p.id === pokemonId);
    },
    [team]
  );

  const addToTeam = useCallback(
    async (pokemonId) => {
      if (!user?.id) throw new Error('Usuário não autenticado');
      await teamService.addToTeam(user.id, pokemonId);
      await refreshTeam();
    },
    [user?.id, refreshTeam]
  );

  const removeFromTeam = useCallback(
    async (pokemonId) => {
      if (!user?.id) throw new Error('Usuário não autenticado');
      await teamService.removeFromTeam(user.id, pokemonId);
      await refreshTeam();
    },
    [user?.id, refreshTeam]
  );

  const value = useMemo(
    () => ({
      team,
      loading,
      canAdd,
      addToTeam,
      removeFromTeam,
      refreshTeam,
      maxSize: teamService.MAX_TEAM_SIZE,
    }),
    [team, loading, canAdd, addToTeam, removeFromTeam, refreshTeam]
  );

  return <TeamContext.Provider value={value}>{children}</TeamContext.Provider>;
}

export function useTeam() {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error('useTeam deve ser usado dentro de TeamProvider');
  }
  return context;
}
