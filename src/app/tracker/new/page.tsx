'use client';

import { useRouter } from 'next/navigation';
import { PitchForm } from '@/components/pitch-form/PitchForm';
import { usePitches } from '@/hooks/usePitches';
import type { PitchRecord } from '@/lib/types';

export default function NewPitchPage() {
  const router = useRouter();
  const { addPitch } = usePitches();

  function handleSubmit(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>) {
    addPitch(data);
  }

  return <PitchForm onSubmit={handleSubmit} onExit={() => router.push('/tracker')} />;
}
