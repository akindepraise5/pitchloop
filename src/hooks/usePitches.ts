'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { PitchRecord, Platform, PitchType, Status } from '@/lib/types';

/* ─── DB ↔ app mapping ──────────────────────────────── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function dbToRecord(row: any): PitchRecord {
  return {
    id: row.id,
    companyName: row.company_name,
    contactPerson: row.contact_person ?? undefined,
    platform: (row.platform as Platform) ?? undefined,
    contactInfo: row.contact_info ?? undefined,
    pitchType: (row.pitch_type as PitchType) ?? undefined,
    status: row.status as Status,
    datePitched: row.date_pitched ?? undefined,
    nextFollowUpDate: row.next_follow_up_date ?? undefined,
    nextAction: row.next_action ?? undefined,
    notes: row.notes ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function recordToInsert(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>, userId: string) {
  return {
    user_id: userId,
    company_name: data.companyName,
    contact_person: data.contactPerson ?? null,
    platform: data.platform ?? null,
    contact_info: data.contactInfo ?? null,
    pitch_type: data.pitchType ?? null,
    status: data.status,
    date_pitched: data.datePitched ?? null,
    next_follow_up_date: data.nextFollowUpDate ?? null,
    next_action: data.nextAction ?? null,
    notes: data.notes ?? null,
  };
}

function recordToUpdate(data: Partial<PitchRecord>) {
  const row: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (data.companyName !== undefined)      row.company_name = data.companyName;
  if (data.contactPerson !== undefined)    row.contact_person = data.contactPerson ?? null;
  if (data.platform !== undefined)         row.platform = data.platform ?? null;
  if (data.contactInfo !== undefined)      row.contact_info = data.contactInfo ?? null;
  if (data.pitchType !== undefined)        row.pitch_type = data.pitchType ?? null;
  if (data.status !== undefined)           row.status = data.status;
  if (data.datePitched !== undefined)      row.date_pitched = data.datePitched ?? null;
  if (data.nextFollowUpDate !== undefined) row.next_follow_up_date = data.nextFollowUpDate ?? null;
  if (data.nextAction !== undefined)       row.next_action = data.nextAction ?? null;
  if (data.notes !== undefined)            row.notes = data.notes ?? null;
  return row;
}

/* ─── Hook ──────────────────────────────────────────── */

export function usePitches() {
  const [pitches, setPitches] = useState<PitchRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function load() {
      const { data } = await supabase
        .from('pitches')
        .select('*')
        .order('created_at', { ascending: false });
      setPitches((data ?? []).map(dbToRecord));
      setLoading(false);
    }

    load();
  }, []);

  async function addPitch(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<PitchRecord> {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    // Optimistic insert
    const optimisticId = `opt_${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    const optimistic: PitchRecord = { ...data, id: optimisticId, createdAt: now, updatedAt: now };
    setPitches((prev) => [optimistic, ...prev]);

    const { data: saved, error } = await supabase
      .from('pitches')
      .insert(recordToInsert(data, user.id))
      .select()
      .single();

    if (error || !saved) {
      setPitches((prev) => prev.filter((p) => p.id !== optimisticId));
      throw error ?? new Error('Failed to save pitch');
    }

    const real = dbToRecord(saved);
    setPitches((prev) => prev.map((p) => (p.id === optimisticId ? real : p)));
    return real;
  }

  async function updatePitch(id: string, data: Partial<PitchRecord>): Promise<void> {
    const supabase = createClient();

    // Optimistic update
    setPitches((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p))
    );

    const { error } = await supabase
      .from('pitches')
      .update(recordToUpdate(data))
      .eq('id', id);

    if (error) {
      // Reload on failure to restore accurate state
      const { data: rows } = await supabase
        .from('pitches')
        .select('*')
        .order('created_at', { ascending: false });
      setPitches((rows ?? []).map(dbToRecord));
      throw error;
    }
  }

  async function deletePitch(id: string): Promise<void> {
    const supabase = createClient();

    // Optimistic delete
    setPitches((prev) => prev.filter((p) => p.id !== id));

    const { error } = await supabase.from('pitches').delete().eq('id', id);

    if (error) {
      const { data: rows } = await supabase
        .from('pitches')
        .select('*')
        .order('created_at', { ascending: false });
      setPitches((rows ?? []).map(dbToRecord));
      throw error;
    }
  }

  function getPitch(id: string): PitchRecord | undefined {
    return pitches.find((p) => p.id === id);
  }

  async function updateStatus(id: string, status: Status): Promise<void> {
    return updatePitch(id, { status });
  }

  return { pitches, loading, addPitch, updatePitch, deletePitch, getPitch, updateStatus };
}
