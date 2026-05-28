import { StyleSheet } from 'react-native';
import { colors, layout } from '../../constants/theme';

export const styles = StyleSheet.create({
  container: {
    height: layout.headerHeight,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  menuButton: {
    position: 'absolute',
    left: 16,
    zIndex: 2,
    padding: 4,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    zIndex: 2,
    padding: 4,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  pokeball: {
    width: 40,
    height: 40,
    marginBottom: -8,
  },
});
