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

  function handleSubmit(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>) {
    updatePitch(id, data);
    router.push('/tracker');
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      <div className="mb-6 pt-1">
        <h1 className="text-2xl font-bold text-[#0A0A0A] tracking-tight">Edit Pitch</h1>
        {pitch && (
          <p className="text-sm text-gray-400 mt-0.5">{pitch.companyName}</p>
        )}
      </div>
      <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 md:p-6">
        {pitch ? (
          <PitchForm initialData={pitch} onSubmit={handleSubmit} />
        ) : (
          <div className="py-10 text-center text-gray-400 text-sm">Loading...</div>
        )}
      </div>
    </div>
  );
}
