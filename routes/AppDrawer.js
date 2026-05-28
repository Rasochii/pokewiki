import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchScreen from '../screens/SearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import TeamScreen from '../screens/TeamScreen';
import PokemonDetailsScreen from '../screens/PokemonDetailsScreen';
import CustomDrawerContent from './CustomDrawerContent';
import { colors } from '../constants/theme';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function SearchStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SearchMain" component={SearchScreen} />
      <Stack.Screen name="PokemonDetails" component={PokemonDetailsScreen} />
    </Stack.Navigator>
  );
}

function FavoritesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FavoritesMain" component={FavoritesScreen} />
      <Stack.Screen name="PokemonDetails" component={PokemonDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function AppDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: 280 },
        drawerActiveTintColor: colors.primary,
      }}
    >
      <Drawer.Screen
        name="Search"
        component={SearchStack}
        options={{ title: 'Busca' }}
      />
      <Drawer.Screen
        name="Favorites"
        component={FavoritesStack}
        options={{ title: 'Favoritos' }}
      />
      <Drawer.Screen name="Team" component={TeamScreen} options={{ title: 'Meu Time' }} />
    </Drawer.Navigator>
  );
}
