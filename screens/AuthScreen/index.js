import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import { mapAuthError } from '../../services/authService';
import Loading from '../../components/Loading';
import { styles } from './styles';

export default function AuthScreen() {
  const { signIn, signUp, isConfigured } = useAuth();
  const [mode, setMode] = useState('login');
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');

  const onSubmit = async (data) => {
    if (!isConfigured) {
      Alert.alert('Configuração', 'Configure o Supabase no arquivo .env antes de continuar.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signIn({ email: data.email, password: data.password });
      } else {
        await signUp({
          name: data.name,
          email: data.email,
          password: data.password,
        });
        Alert.alert('Sucesso', 'Conta criada! Você já pode usar o PokéWiki.');
      }
    } catch (error) {
      Alert.alert('Erro', mapAuthError(error));
    } finally {
      setSubmitting(false);
    }
  };

  if (submitting) {
    return <Loading message={mode === 'login' ? 'Entrando...' : 'Cadastrando...'} />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <Image source={require('../../assets/icon.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.tagline}>Conheça o incrível mundo Pokémon!</Text>

        {!isConfigured ? (
          <View style={styles.configWarning}>
            <Text style={styles.configWarningText}>
              Copie .env.example para .env e preencha EXPO_PUBLIC_SUPABASE_URL e
              EXPO_PUBLIC_SUPABASE_ANON_KEY.
            </Text>
          </View>
        ) : null}

        <View style={styles.card}>
          <View style={styles.toggle}>
            <Pressable
              style={[styles.toggleButton, mode === 'login' && styles.toggleActive]}
              onPress={() => setMode('login')}
            >
              <Text style={[styles.toggleText, mode === 'login' && styles.toggleTextActive]}>Login</Text>
            </Pressable>
            <Pressable
              style={[styles.toggleButton, mode === 'register' && styles.toggleActive]}
              onPress={() => setMode('register')}
            >
              <Text style={[styles.toggleText, mode === 'register' && styles.toggleTextActive]}>
                Cadastro
              </Text>
            </Pressable>
          </View>

          {mode === 'register' ? (
            <View style={styles.field}>
              <Text style={styles.label}>Nome</Text>
              <Controller
                control={control}
                name="name"
                rules={{ required: 'Nome é obrigatório' }}
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={[styles.input, errors.name && styles.inputError]}
                    value={value}
                    onChangeText={onChange}
                    placeholder="Seu nome"
                  />
                )}
              />
              {errors.name ? <Text style={styles.errorText}>{errors.name.message}</Text> : null}
            </View>
          ) : null}

          <View style={styles.field}>
            <Text style={styles.label}>E-mail</Text>
            <Controller
              control={control}
              name="email"
              rules={{
                required: 'E-mail é obrigatório',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'E-mail inválido',
                },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="seu@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              )}
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email.message}</Text> : null}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Senha</Text>
            <Controller
              control={control}
              name="password"
              rules={{
                required: 'Senha é obrigatória',
                minLength: { value: 6, message: 'Mínimo de 6 caracteres' },
              }}
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.password && styles.inputError]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="******"
                  secureTextEntry
                />
              )}
            />
            {errors.password ? <Text style={styles.errorText}>{errors.password.message}</Text> : null}
          </View>

          {mode === 'register' ? (
            <View style={styles.field}>
              <Text style={styles.label}>Confirmar senha</Text>
              <Controller
                control={control}
                name="confirmPassword"
                rules={{
                  required: 'Confirme a senha',
                  validate: (value) => value === password || 'As senhas não coincidem',
                }}
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={[styles.input, errors.confirmPassword && styles.inputError]}
                    value={value}
                    onChangeText={onChange}
                    placeholder="******"
                    secureTextEntry
                  />
                )}
              />
              {errors.confirmPassword ? (
                <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>
              ) : null}
            </View>
          ) : null}

          <Pressable style={styles.submitButton} onPress={handleSubmit(onSubmit)}>
            <Text style={styles.submitText}>{mode === 'login' ? 'Entrar' : 'Cadastrar'}</Text>
          </Pressable>
        </View>

        <Image source={require('../../assets/splash-icon.png')} style={styles.mascot} resizeMode="contain" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
