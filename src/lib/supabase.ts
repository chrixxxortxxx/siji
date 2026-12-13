import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** `null` when the Supabase env vars aren't set (e.g. a fresh local checkout). */
export const supabase: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null;

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function saveContactMessage(msg: ContactMessage): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.from('contact_messages').insert(msg);
  if (error) throw error;
}
