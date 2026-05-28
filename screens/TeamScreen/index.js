import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  Switch,
  Text,
  View,
} from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../../components/Header';
import TeamSlot from '../../components/TeamSlot';
import SearchInput from '../../components/SearchInput';
import Loading from '../../components/Loading';
import { useTeam } from '../../context/TeamContext';
import { useFavorites } from '../../context/FavoritesContext';
import {
  fetchPokemonList,
  searchPokemonByName,
  mapApiError,
} from '../../services/pokemonApi';
import { mapTeamError, MAX_TEAM_SIZE } from '../../services/teamService';
import { colors } from '../../constants/theme';
import { styles } from './styles';

export default function TeamScreen() {
  const navigation = useNavigation();
  const { team, loading, addToTeam, removeFromTeam, canAdd } = useTeam();
  const { favorites, isFavorite } = useFavorites();
  const [modalVisible, setModalVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [pokemons, setPokemons] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [listLoading, setListLoading] = useState(false);

  const slots = useMemo(() => {
    const filled = [...team];
    while (filled.length < MAX_TEAM_SIZE) filled.push(null);
    return filled.slice(0, MAX_TEAM_SIZE);
  }, [team]);

  const loadPickerList = useCallback(async () => {
    setListLoading(true);
    try {
      const data = query.trim()
        ? await searchPokemonByName(query)
        : await fetchPokemonList(151);
      setPokemons(data);
    } catch (err) {
      Alert.alert('Erro', mapApiError(err));
    } finally {
      setListLoading(false);
    }
  }, [query]);

  useEffect(() => {
    if (!modalVisible) return undefined;
    const timer = setTimeout(loadPickerList, query ? 400 : 0);
    return () => clearTimeout(timer);
  }, [modalVisible, query, loadPickerList]);

  const pickerData = useMemo(() => {
    if (!favoritesOnly) return pokemons;
    return pokemons.filter((p) => favorites.includes(p.id));
  }, [pokemons, favoritesOnly, favorites]);

  const openPicker = () => {
    if (team.length >= MAX_TEAM_SIZE) {
      Alert.alert('Time completo', mapTeamError('TEAM_FULL'));
      return;
    }
    setModalVisible(true);
  };

  const handleAdd = async (pokemon) => {
    if (!canAdd(pokemon.id)) {
      Alert.alert('Time', mapTeamError('DUPLICATE'));
      return;
    }
    try {
      await addToTeam(pokemon.id);
      setModalVisible(false);
      setQuery('');
    } catch (err) {
      Alert.alert('Time', mapTeamError(err.message));
    }
  };

  const handleRemove = async (pokemon) => {
    try {
      await removeFromTeam(pokemon.id);
    } catch {
      Alert.alert('Erro', 'Não foi possível remover do time.');
    }
  };

  if (loading && !team.length) {
    return (
      <View style={styles.container}>
        <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
        <Loading message="Carregando time..." />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      <View style={styles.content}>
        <Text style={styles.heading}>Monte seu time ideal!</Text>
        <Text style={styles.subheading}>Adicione o pokémon que quiser ao seu time!</Text>

        <View style={styles.grid}>
          {slots.map((pokemon, index) => (
            <TeamSlot
              key={pokemon ? `filled-${pokemon.id}` : `empty-${index}`}
              pokemon={pokemon}
              onPress={pokemon ? undefined : openPicker}
              onRemove={pokemon ? () => handleRemove(pokemon) : undefined}
            />
          ))}
        </View>
      </View>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Pressable style={styles.closeModal} onPress={() => setModalVisible(false)}>
              <Ionicons name="close" size={28} color={colors.text} />
            </Pressable>
            <Text style={styles.modalTitle}>Adicionar Pokémon</Text>
            <SearchInput value={query} onChangeText={setQuery} placeholder="Buscar Pokémon" />

            <View style={styles.filterRow}>
              <Text style={styles.filterLabel}>Favoritos</Text>
              <Switch
                value={favoritesOnly}
                onValueChange={setFavoritesOnly}
                trackColor={{ false: '#ccc', true: colors.accentBlue }}
              />
            </View>

            {listLoading ? (
              <Loading message="Buscando..." />
            ) : (
              <FlatList
                data={pickerData}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                  <Pressable style={styles.pickerItem} onPress={() => handleAdd(item)}>
                    <Text style={styles.pickerName}>{item.name}</Text>
                    {isFavorite(item.id) ? (
                      <Ionicons name="heart" size={16} color={colors.accentYellow} />
                    ) : null}
                  </Pressable>
                )}
                ListEmptyComponent={<Text>Nenhum Pokémon disponível.</Text>}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
