import { StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 149,
    height: 149,
  },
  title: {
    marginTop: 16,
    fontSize: 28,
    fontWeight: '700',
    color: colors.white,
  },
});
