import { StyleSheet } from 'react-native';
import { colors, layout } from '../../constants/theme';

export const styles = StyleSheet.create({
  slot: {
    width: '48%',
    height: 120,
    borderRadius: layout.borderRadius,
    overflow: 'hidden',
    marginBottom: 16,
    position: 'relative',
  },
  empty: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filled: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  image: {
    width: 82,
    height: 82,
    alignSelf: 'center',
    marginTop: 4,
  },
  info: {
    backgroundColor: colors.cardFooter,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  name: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '600',
  },
  types: {
    fontSize: 11,
    color: colors.white,
    opacity: 0.9,
  },
  emptyLabel: {
    marginTop: 8,
    fontSize: 14,
    color: colors.textSecondary,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 2,
  },
});
