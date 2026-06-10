'use client';

import { useState, useEffect } from 'react';
import type { PitchRecord, Status } from '@/lib/types';
import { loadPitches, savePitches } from '@/lib/storage';

export function usePitches() {
  const [pitches, setPitches] = useState<PitchRecord[]>([]);

  useEffect(() => {
    setPitches(loadPitches());
  }, []);

  function addPitch(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>): PitchRecord {
    const now = new Date().toISOString();
    const newPitch: PitchRecord = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    const updated = [newPitch, ...pitches];
    savePitches(updated);
    setPitches(updated);
    return newPitch;
  }

  function updatePitch(id: string, data: Partial<PitchRecord>): void {
    const updated = pitches.map((p) =>
      p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
    );
    savePitches(updated);
    setPitches(updated);
  }

  function deletePitch(id: string): void {
    const updated = pitches.filter((p) => p.id !== id);
    savePitches(updated);
    setPitches(updated);
  }

  function getPitch(id: string): PitchRecord | undefined {
    return pitches.find((p) => p.id === id);
  }

  function updateStatus(id: string, status: Status): void {
    updatePitch(id, { status });
  }

  return { pitches, addPitch, updatePitch, deletePitch, getPitch, updateStatus };
}
