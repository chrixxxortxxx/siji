import { useEffect, useState } from 'react';
import { fallbackServices, type ConsultingService } from '../data/consulting';
import { supabase } from './supabase';

const SERVICE_COLUMNS = 'id, position, title, icon, price, summary, points, published';

const db = () => {
  if (!supabase) throw new Error('Supabase is not configured');
  return supabase;
};

/** Services in page order. `all` includes hidden ones (only an admin gets those back). */
export async function fetchServices(all = false): Promise<ConsultingService[]> {
  let query = db().from('consulting_services').select(SERVICE_COLUMNS);
  if (!all) query = query.eq('published', true);
  const { data, error } = await query.order('position').order('id');
  if (error) throw error;
  return data as ConsultingService[];
}

/** The published services for the Consulting page; null while loading. Falls back to the built-in list if the database can't be reached. */
export function usePublishedServices(): ConsultingService[] | null {
  const [services, setServices] = useState<ConsultingService[] | null>(supabase ? null : fallbackServices);
  useEffect(() => {
    if (!supabase) return;
    let live = true;
    fetchServices()
      .then((list) => live && setServices(list))
      .catch(() => live && setServices(fallbackServices));
    return () => {
      live = false;
    };
  }, []);
  return services;
}

export type ServiceDraft = Omit<ConsultingService, 'id'> & { id?: number };

export async function saveService(s: ServiceDraft): Promise<void> {
  const row = {
    position: s.position,
    title: s.title.trim(),
    icon: s.icon,
    price: s.price?.trim() || null,
    summary: s.summary.trim(),
    points: s.points.map((p) => p.trim()).filter(Boolean),
    published: s.published,
  };
  const { data, error } = s.id
    ? await db().from('consulting_services').update(row).eq('id', s.id).select('id')
    : await db().from('consulting_services').insert(row).select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('Not saved — is this account an admin?');
}

export async function deleteService(id: number): Promise<void> {
  const { data, error } = await db().from('consulting_services').delete().eq('id', id).select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('Not deleted — is this account an admin?');
}

/** Saves a new order: positions become 1, 2, 3… in the order given. Only rows that moved are written. */
export async function reorderServices(ordered: ConsultingService[]): Promise<void> {
  const changed = ordered.map((s, i) => ({ s, position: i + 1 })).filter(({ s, position }) => s.position !== position);
  for (const { s, position } of changed) {
    const { error } = await db().from('consulting_services').update({ position }).eq('id', s.id);
    if (error) throw error;
  }
}

// ---------- Inquiries & messages ----------

export interface InquiryInput {
  name: string;
  email: string;
  organization: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
}

export async function sendInquiry(inquiry: InquiryInput): Promise<void> {
  const { error } = await db().from('consulting_inquiries').insert(inquiry);
  if (error) throw error;
}

export interface Inquiry extends InquiryInput {
  id: number;
  created_at: string;
  read: boolean;
}

export interface Message {
  id: number;
  created_at: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
}

export type InboxTable = 'consulting_inquiries' | 'contact_messages';

export async function fetchInquiries(): Promise<Inquiry[]> {
  const { data, error } = await db().from('consulting_inquiries').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data as Inquiry[];
}

export async function fetchMessages(): Promise<Message[]> {
  const { data, error } = await db()
    .from('contact_messages')
    .select('id, created_at, name, email, subject, message, read')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as Message[];
}

export async function setRead(table: InboxTable, id: number, read: boolean): Promise<void> {
  const { data, error } = await db().from(table).update({ read }).eq('id', id).select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('Not updated — is this account an admin?');
}

export async function deleteFromInbox(table: InboxTable, id: number): Promise<void> {
  const { data, error } = await db().from(table).delete().eq('id', id).select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('Not deleted — is this account an admin?');
}
