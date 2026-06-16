'use client';

import { useRouter, useParams } from 'next/navigation';
import { PitchForm } from '@/components/pitch-form/PitchForm';
import { usePitches } from '@/hooks/usePitches';
import type { PitchRecord } from '@/lib/types';

export default function EditPitchPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { pitches, updatePitch } = usePitches();

  const pitch = pitches.find((p) => p.id === id);

  if (pitches.length > 0 && !pitch) {
    router.replace('/tracker');
    return null;
  }

  async function handleSubmit(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>) {
    await updatePitch(id, data);
  }

  if (!pitch) {
    return (
      <div className="mx-auto max-w-3xl p-4 md:p-6 xl:p-8">
        <div className="rounded-2xl border border-[#ECECEC] bg-white py-10 text-center text-sm text-gray-400 shadow-card">
          Loading…
        </div>
      </div>
    );
  }

  return (
    <PitchForm initialData={pitch} onSubmit={handleSubmit} onExit={() => router.push('/tracker')} />
  );
}
