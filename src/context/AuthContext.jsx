import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error('Failed to load auth session:', error.message);
      }

      if (!mounted) {
        return;
      }

      setSession(data.session ?? null);
      setUser(data.session?.user ?? null);
      setLoading(false);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({
      session,
      user,
      loading,
      isAuthenticated: Boolean(session),
      async signIn({ email, password }) {
        if (!isSupabaseConfigured) {
          return {
            data: null,
            error: new Error(
              'Supabase is not configured yet. Add your environment variables and restart the app.'
            ),
          };
        }

        try {
          return await supabase.auth.signInWithPassword({ email, password });
        } catch (error) {
          return { data: null, error };
        }
      },
      async signUp({ email, password }) {
        if (!isSupabaseConfigured) {
          return {
            data: null,
            error: new Error(
              'Supabase is not configured yet. Add your environment variables and restart the app.'
            ),
          };
        }

        try {
          return await supabase.auth.signUp({ email, password });
        } catch (error) {
          return { data: null, error };
        }
      },
      async signOut() {
        if (!isSupabaseConfigured) {
          return {
            error: new Error(
              'Supabase is not configured yet. Add your environment variables and restart the app.'
            ),
          };
        }

        try {
          return await supabase.auth.signOut();
        } catch (error) {
          return { error };
        }
      },
    }),
    [loading, session, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }

  return context;
}
