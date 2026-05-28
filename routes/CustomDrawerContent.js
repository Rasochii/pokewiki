import { Image, Pressable, Text, View } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors } from '../constants/theme';
import { StyleSheet } from 'react-native';

const items = [
  { name: 'Search', label: 'Busca', icon: 'search' },
  { name: 'Favorites', label: 'Favoritos', icon: 'heart' },
  { name: 'Team', label: 'Meu Time', icon: 'people' },
];

export default function CustomDrawerContent(props) {
  const { user, signOut } = useAuth();
  const activeRoute = props.state.routes[props.state.index]?.name;

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image source={require('../assets/icon.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.appName}>PokéWiki</Text>
        <Text style={styles.userName}>
          {user?.user_metadata?.name || user?.email || 'Treinador'}
        </Text>
      </View>

      {items.map((item) => {
        const focused = activeRoute === item.name;
        return (
          <Pressable
            key={item.name}
            style={[styles.item, focused && styles.itemActive]}
            onPress={() => props.navigation.navigate(item.name)}
          >
            <Ionicons
              name={focused ? item.icon : `${item.icon}-outline`}
              size={22}
              color={focused ? colors.white : colors.text}
            />
            <Text style={[styles.itemLabel, focused && styles.itemLabelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}

      <Pressable style={styles.logout} onPress={signOut}>
        <Ionicons name="log-out-outline" size={22} color={colors.primary} />
        <Text style={styles.logoutText}>Sair</Text>
      </Pressable>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    marginBottom: 16,
  },
  logo: {
    width: 80,
    height: 80,
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 8,
  },
  userName: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  itemActive: {
    backgroundColor: colors.primary,
  },
  itemLabel: {
    marginLeft: 16,
    fontSize: 16,
    color: colors.text,
  },
  itemLabelActive: {
    color: colors.white,
    fontWeight: '600',
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 'auto',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  logoutText: {
    marginLeft: 12,
    fontSize: 16,
    color: colors.primary,
    fontWeight: '600',
  },
});
