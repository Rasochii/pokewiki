import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  RefreshControl,
  Switch,
  Text,
  View,
} from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import SearchInput from '../../components/SearchInput';
import PokemonCard from '../../components/PokemonCard';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import { useFavorites } from '../../context/FavoritesContext';
import {
  fetchPokemonList,
  searchPokemonByName,
  mapApiError,
} from '../../services/pokemonApi';
import { colors } from '../../constants/theme';
import { styles } from './styles';

export default function SearchScreen() {
  const navigation = useNavigation();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState('');
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [error, setError] = useState(null);

  const loadList = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchPokemonList(151);
      setPokemons(data);
    } catch (err) {
      setError(mapApiError(err));
    }
  }, []);

  useEffect(() => {
    loadList().finally(() => setLoading(false));
  }, [loadList]);

  useEffect(() => {
    if (!query.trim()) {
      loadList();
      return undefined;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await searchPokemonByName(query);
        setPokemons(results);
        if (!results.length) setError('Pokémon não encontrado.');
      } catch (err) {
        setError(mapApiError(err));
        setPokemons([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query, loadList]);

  const displayed = useMemo(() => {
    if (!favoritesOnly) return pokemons;
    return pokemons.filter((p) => favorites.includes(p.id));
  }, [pokemons, favoritesOnly, favorites]);

  const onRefresh = async () => {
    setRefreshing(true);
    setQuery('');
    await loadList();
    setRefreshing(false);
  };

  const handleFavorite = async (pokemon) => {
    try {
      await toggleFavorite(pokemon.id);
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar favoritos.');
    }
  };

  if (loading && !pokemons.length) {
    return (
      <View style={styles.container}>
        <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
        <Loading message="Buscando Pokémon..." />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <View style={styles.content}>
        <Text style={styles.heading}>Bem-vindo ao PokéWiki!</Text>
        <Text style={styles.subheading}>Busque pelo pokémon que queira conhecer.</Text>

        <SearchInput value={query} onChangeText={setQuery} />

        <View style={styles.filterRow}>
          <Text style={styles.filterLabel}>Favoritos</Text>
          <Switch
            value={favoritesOnly}
            onValueChange={setFavoritesOnly}
            trackColor={{ false: '#ccc', true: colors.accentBlue }}
            thumbColor={favoritesOnly ? colors.primary : '#f4f4f4'}
          />
        </View>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <FlatList
          data={displayed}
          keyExtractor={(item) => String(item.id)}
          numColumns={3}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={
            <EmptyState
              title="Nenhum Pokémon encontrado"
              message={favoritesOnly ? 'Favorite alguns Pokémon na busca.' : 'Tente outro nome.'}
              icon="paw-outline"
            />
          }
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              isFavorite={isFavorite(item.id)}
              onPress={() => navigation.navigate('PokemonDetails', { pokemonId: item.id })}
              onFavoritePress={() => handleFavorite(item)}
            />
          )}
        />
      </View>
    </View>
  );
}
