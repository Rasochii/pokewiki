import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../../components/Header';
import FavoriteButton from '../../components/FavoriteButton';
import Loading from '../../components/Loading';
import { useFavorites } from '../../context/FavoritesContext';
import { useTeam } from '../../context/TeamContext';
import { fetchPokemonDetails, mapApiError } from '../../services/pokemonApi';
import { mapTeamError } from '../../services/teamService';
import { getTypeColor } from '../../constants/theme';
import { styles } from './styles';

export default function PokemonDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { pokemonId } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToTeam, canAdd, team, maxSize } = useTeam();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPokemonDetails(pokemonId);
        setPokemon(data);
      } catch (err) {
        setError(mapApiError(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [pokemonId]);

  const handleFavorite = async () => {
    try {
      await toggleFavorite(pokemonId);
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar favoritos.');
    }
  };

  const handleAddTeam = async () => {
    if (team.length >= maxSize) {
      Alert.alert('Time', mapTeamError('TEAM_FULL'));
      return;
    }
    if (!canAdd(pokemonId)) {
      Alert.alert('Time', mapTeamError('DUPLICATE'));
      return;
    }
    try {
      await addToTeam(pokemonId);
      Alert.alert('Sucesso', `${pokemon?.name} foi adicionado ao seu time!`);
    } catch (err) {
      Alert.alert('Time', mapTeamError(err.message));
    }
  };

  if (loading) {
    return <Loading message="Carregando detalhes..." />;
  }

  if (error || !pokemon) {
    return (
      <View style={styles.container}>
        <Header showBack showMenu={false} onBackPress={() => navigation.goBack()} />
        <View style={{ padding: 24 }}>
          <Text>{error || 'Pokémon não encontrado.'}</Text>
        </View>
      </View>
    );
  }

  const typeColor = getTypeColor(pokemon.primaryType);

  return (
    <View style={styles.container}>
      <Header showBack showMenu={false} onBackPress={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.hero, { backgroundColor: typeColor }]}>
          <Image source={{ uri: pokemon.image }} style={styles.heroImage} resizeMode="contain" />
        </View>

        <View style={styles.content}>
          <Pressable style={styles.addButton} onPress={handleAddTeam}>
            <Text style={styles.addButtonText}>Adicionar ao time</Text>
          </Pressable>

          <View style={styles.nameRow}>
            <Text style={styles.name}>{pokemon.name}</Text>
            <FavoriteButton
              active={isFavorite(pokemon.id)}
              onPress={handleFavorite}
              size={28}
              inline
            />
          </View>

          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{pokemon.description}</Text>

          <Text style={styles.sectionTitle}>Atributos base</Text>
          <View style={styles.statsGrid}>
            {pokemon.stats.map((stat) => (
              <View key={stat.name} style={styles.statItem}>
                <Text style={styles.statLabel}>{stat.name}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.sectionTitle}>Peso</Text>
              <Text style={styles.statValue}>{pokemon.weight} kg</Text>
            </View>
            <View style={styles.metaItem}>
              <Text style={styles.sectionTitle}>Altura</Text>
              <Text style={styles.statValue}>{pokemon.height} m</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Linha evolutiva</Text>
          <Text style={styles.evolution}>{pokemon.evolutionLine}</Text>
        </View>
      </ScrollView>
    </View>
  );
}
