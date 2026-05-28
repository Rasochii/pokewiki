import { Image, Pressable, Text, View } from 'react-native';
import { getTypeColor } from '../../constants/theme';
import FavoriteButton from '../FavoriteButton';
import { styles } from './styles';

export default function PokemonCard({ pokemon, onPress, onFavoritePress, isFavorite }) {
  const typeColor = getTypeColor(pokemon.primaryType || pokemon.types?.[0]);

  return (
    <View style={styles.wrapper}>
      <Pressable style={[styles.card, { backgroundColor: typeColor }]} onPress={onPress}>
        {onFavoritePress ? (
          <FavoriteButton active={isFavorite} onPress={onFavoritePress} />
        ) : null}
        <Image source={{ uri: pokemon.image }} style={styles.image} resizeMode="contain" />
        <View style={styles.footer}>
          <Text style={styles.number}>nº: {pokemon.number || String(pokemon.id).padStart(3, '0')}</Text>
          <Text style={styles.name} numberOfLines={1}>
            {pokemon.name}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}
