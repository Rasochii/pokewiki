import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';
import AuthStack from './AuthStack';
import AppDrawer from './AppDrawer';

export default function Routes() {
  const { session, loading } = useAuth();

  if (loading) {
    return <Loading message="Iniciando PokéWiki..." />;
  }

  return (
    <NavigationContainer>
      {session ? <AppDrawer /> : <AuthStack />}
    </NavigationContainer>
  );
}
