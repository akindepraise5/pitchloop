'use client';

import { useRouter } from 'next/navigation';
import { PitchForm } from '@/components/pitch-form/PitchForm';
import { usePitches } from '@/hooks/usePitches';
import type { PitchRecord } from '@/lib/types';

export default function NewPitchPage() {
  const router = useRouter();
  const { addPitch } = usePitches();

  async function handleSubmit(data: Omit<PitchRecord, 'id' | 'createdAt' | 'updatedAt'>) {
    await addPitch(data);

    // Pass the saved pitch summary to the success page via query params
    const params = new URLSearchParams();
    params.set('company', data.companyName);
    params.set('status', data.status);
    if (data.platform) params.set('platform', data.platform);
    if (data.nextFollowUpDate) params.set('followup', data.nextFollowUpDate);

    router.push(`/tracker/new/success?${params.toString()}`);
  }

  return <PitchForm onSubmit={handleSubmit} onExit={() => router.push('/tracker')} />;
}
