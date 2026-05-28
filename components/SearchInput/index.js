import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import { styles } from './styles';

export default function SearchInput({ value, onChangeText, placeholder = 'Insira o nome do pokémon' }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={24} color={colors.textSecondary} style={styles.icon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
}
