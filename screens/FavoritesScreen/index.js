import { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, RefreshControl, Text, View } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import PokemonCard from '../../components/PokemonCard';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import { useFavorites } from '../../context/FavoritesContext';
import { enrichPokemonList } from '../../services/pokemonApi';
import { styles } from './styles';

export default function FavoritesScreen() {
  const navigation = useNavigation();
  const { favorites, isFavorite, toggleFavorite, refreshFavorites } = useFavorites();
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFavorites = useCallback(async () => {
    if (!favorites.length) {
      setPokemons([]);
      return;
    }
    const data = await enrichPokemonList(favorites);
    setPokemons(data);
  }, [favorites]);

  useEffect(() => {
    setLoading(true);
    loadFavorites().finally(() => setLoading(false));
  }, [loadFavorites]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshFavorites();
    await loadFavorites();
    setRefreshing(false);
  };

  const handleRemove = async (pokemon) => {
    try {
      await toggleFavorite(pokemon.id);
    } catch {
      Alert.alert('Erro', 'Não foi possível remover dos favoritos.');
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
        <Loading message="Carregando favoritos..." />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <View style={styles.content}>
        <Text style={styles.heading}>Meus Favoritos</Text>
        <Text style={styles.subheading}>Pokémon que você marcou com coração.</Text>

        <FlatList
          data={pokemons}
          keyExtractor={(item) => String(item.id)}
          numColumns={3}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={
            <EmptyState
              title="Nenhum favorito ainda"
              message="Explore a busca e toque no coração para favoritar."
              icon="heart-outline"
            />
          }
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              isFavorite={isFavorite(item.id)}
              onPress={() => navigation.navigate('PokemonDetails', { pokemonId: item.id })}
              onFavoritePress={() => handleRemove(item)}
            />
          )}
        />
      </View>
    </View>
  );
}
