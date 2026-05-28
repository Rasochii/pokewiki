export const colors = {
  primary: '#EF5350',
  primaryDark: '#ED1C24',
  background: '#FFFFFF',
  text: '#121212',
  textSecondary: 'rgba(0, 0, 0, 0.7)',
  accentBlue: '#42A5F5',
  cardFooter: '#42A5F5',
  accentYellow: '#FFCA28',
  border: '#000000',
  white: '#FFFFFF',
  error: '#D32F2F',
  success: '#388E3C',
  drawerInactive: '#666666',
};

export const typeColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
  default: '#A8A77A',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  title: 20,
  subtitle: 14,
  body: 16,
  small: 12,
  caption: 10,
};

export const layout = {
  headerHeight: 64,
  cardHeight: 100,
  borderRadius: 8,
  buttonRadius: 12,
};

export function getTypeColor(typeName) {
  if (!typeName) return typeColors.default;
  const key = typeName.toLowerCase();
  return typeColors[key] || typeColors.default;
}

export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
