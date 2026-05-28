import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import * as favoritesService from '../services/favoritesService';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const refreshFavorites = useCallback(async () => {
    if (!user?.id) {
      setFavorites([]);
      return;
    }

    setLoading(true);
    try {
      const data = await favoritesService.fetchFavorites(user.id);
      setFavorites(data.map((item) => item.pokemon_id));
    } catch {
      setFavorites([]);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    refreshFavorites();
  }, [refreshFavorites]);

  const isFavorite = useCallback(
    (pokemonId) => favorites.includes(pokemonId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (pokemonId) => {
      if (!user?.id) throw new Error('Usuário não autenticado');

      if (isFavorite(pokemonId)) {
        await favoritesService.removeFavorite(user.id, pokemonId);
        setFavorites((prev) => prev.filter((id) => id !== pokemonId));
        return false;
      }

      await favoritesService.addFavorite(user.id, pokemonId);
      setFavorites((prev) => [...prev, pokemonId]);
      return true;
    },
    [user?.id, isFavorite]
  );

  const value = useMemo(
    () => ({
      favorites,
      loading,
      isFavorite,
      toggleFavorite,
      refreshFavorites,
    }),
    [favorites, loading, isFavorite, toggleFavorite, refreshFavorites]
  );

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites deve ser usado dentro de FavoritesProvider');
  }
  return context;
}
