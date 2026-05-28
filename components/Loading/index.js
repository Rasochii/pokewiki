import { ActivityIndicator, Text, View } from 'react-native';
import { colors } from '../../constants/theme';
import { styles } from './styles';

export default function Loading({ message = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}
