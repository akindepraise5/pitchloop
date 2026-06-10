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
    router.push('/tracker');
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      <div className="mb-6 pt-1">
        <h1 className="text-2xl font-bold text-[#0A0A0A] tracking-tight">Add Pitch</h1>
        <p className="text-sm text-gray-400 mt-0.5">Record a new outreach opportunity and plan your next move.</p>
      </div>
      <div className="bg-white rounded-2xl border border-[#EBEBEB] p-5 md:p-6">
        <PitchForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
