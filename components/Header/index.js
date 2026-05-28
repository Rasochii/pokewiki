import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';
import { styles } from './styles';

export default function Header({
  title = 'PokéWiki',
  showMenu = true,
  showBack = false,
  onMenuPress,
  onBackPress,
}) {
  return (
    <View style={styles.container}>
      {showBack ? (
        <Pressable style={styles.backButton} onPress={onBackPress} accessibilityLabel="Voltar">
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </Pressable>
      ) : showMenu ? (
        <Pressable style={styles.menuButton} onPress={onMenuPress} accessibilityLabel="Abrir menu">
          <Ionicons name="menu" size={28} color={colors.white} />
        </Pressable>
      ) : null}

      <View style={styles.center}>
        <Image source={require('../../assets/icon.png')} style={styles.pokeball} resizeMode="contain" />
        {title !== 'PokéWiki' ? <Text style={styles.title}>{title}</Text> : null}
      </View>
    </View>
  );
}
