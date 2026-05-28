import { supabase, isSupabaseConfigured } from './supabase';

export async function signUp({ name, email, password }) {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase não configurado. Defina as variáveis no arquivo .env');
  }

  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: {
      data: { name: name.trim() },
    },
  });

  if (error) throw error;
  return data;
}

export async function signIn({ email, password }) {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase não configurado. Defina as variáveis no arquivo .env');
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error) throw error;
  return data;
}

export async function signOut() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSession() {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function mapAuthError(error) {
  const message = error?.message || 'Erro ao autenticar';

  if (message.includes('Invalid login credentials')) {
    return 'E-mail ou senha incorretos.';
  }
  if (message.includes('User already registered')) {
    return 'Este e-mail já está cadastrado.';
  }
  if (message.includes('Password should be at least')) {
    return 'A senha deve ter no mínimo 6 caracteres.';
  }
  if (message.includes('Unable to validate email')) {
    return 'Informe um e-mail válido.';
  }

  return message;
}
