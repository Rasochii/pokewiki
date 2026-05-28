import { StyleSheet } from 'react-native';
import { colors, layout } from '../../constants/theme';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    maxWidth: '33.33%',
    paddingHorizontal: 5,
    marginBottom: 8,
  },
  card: {
    height: layout.cardHeight,
    borderRadius: layout.borderRadius,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  image: {
    width: 62,
    height: 62,
    borderRadius: layout.borderRadius,
  },
  footer: {
    width: '100%',
    backgroundColor: colors.cardFooter,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  number: {
    fontSize: 10,
    color: colors.white,
    marginBottom: 2,
  },
  name: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '600',
  },
});
