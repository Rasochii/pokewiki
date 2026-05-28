import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import { styles } from './styles';

export default function FavoriteButton({ active, onPress, size = 18, inline = false }) {
  return (
    <Pressable style={inline ? undefined : styles.button} onPress={onPress} hitSlop={8}>
      <Ionicons
        name={active ? 'heart' : 'heart-outline'}
        size={size}
        color={active ? colors.accentYellow : colors.white}
      />
    </Pressable>
  );
}
