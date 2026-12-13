import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

/** The signed-in session: undefined while checking, null when signed out. */
export function useSession(): Session | null | undefined {
  const [session, setSession] = useState<Session | null | undefined>(supabase ? undefined : null);

  useEffect(() => {
    if (!supabase) return;
    let live = true;
    supabase.auth.getSession().then(({ data }) => live && setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => {
      live = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return session;
}

/**
 * Whether the signed-in user is in the admins table: undefined while checking.
 * This only decides what the page shows; the database's row-level security
 * is what actually keeps everyone else out.
 */
export function useIsAdmin(session: Session | null | undefined): boolean | undefined {
  const [isAdmin, setIsAdmin] = useState<boolean | undefined>(undefined);
  // Keyed on the user, not the session object: the session is replaced on every
  // token refresh, and re-checking then would blank the dashboard mid-edit.
  const userId = session?.user.id;
  const signedOut = session === null;

  useEffect(() => {
    if (!supabase || !userId) {
      setIsAdmin(signedOut ? false : undefined);
      return;
    }
    let live = true;
    setIsAdmin(undefined);
    supabase.rpc('is_admin').then(({ data, error }) => live && setIsAdmin(!error && data === true));
    return () => {
      live = false;
    };
  }, [userId, signedOut]);

  return isAdmin;
}

export async function signIn(email: string, password: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  await supabase?.auth.signOut();
}
