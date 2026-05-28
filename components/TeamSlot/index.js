import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, getTypeColor } from '../../constants/theme';
import { styles } from './styles';

export default function TeamSlot({ pokemon, onPress, onRemove }) {
  if (!pokemon) {
    return (
      <Pressable style={[styles.slot, styles.empty]} onPress={onPress}>
        <Ionicons name="add" size={40} color={colors.textSecondary} />
        <Text style={styles.emptyLabel}>Vazio</Text>
      </Pressable>
    );
  }

  const typeLabel = (pokemon.types || [])
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join('/');

  return (
    <View style={[styles.slot, styles.filled, { backgroundColor: getTypeColor(pokemon.primaryType) }]}>
      {onRemove ? (
        <Pressable style={styles.removeButton} onPress={onRemove}>
          <Ionicons name="close-circle" size={24} color={colors.primary} />
        </Pressable>
      ) : null}
      <Image source={{ uri: pokemon.image }} style={styles.image} resizeMode="contain" />
      <View style={styles.info}>
        <Text style={styles.name}>{pokemon.name}</Text>
        {typeLabel ? <Text style={styles.types}>{typeLabel}</Text> : null}
      </View>
    </View>
  );
}
