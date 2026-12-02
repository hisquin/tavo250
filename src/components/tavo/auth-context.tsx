import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
const AuthContext = createContext<{ user: User | null; ready: boolean }>({ user: null, ready: false });
export const useTavoAuth = () => useContext(AuthContext);
export function TavoAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null); const [ready, setReady] = useState(false);
  const router = useRouter(); const query = useQueryClient();
  useEffect(() => {
    let alive = true;
    supabase.auth.getUser().then(({ data }) => { if (alive) { setUser(data.user); setReady(true); } });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') { setUser(session?.user ?? null); setReady(true); return; }
      if (!['SIGNED_IN','SIGNED_OUT','USER_UPDATED','PASSWORD_RECOVERY'].includes(event)) return;
      setUser(session?.user ?? null); setReady(true);
      if (event === 'PASSWORD_RECOVERY') return;
      router.invalidate(); if (event !== 'SIGNED_OUT') query.invalidateQueries();
    });
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, [router, query]);
  return <AuthContext.Provider value={{ user, ready }}>{children}</AuthContext.Provider>;
}
