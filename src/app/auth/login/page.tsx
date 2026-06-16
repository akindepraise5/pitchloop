'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { SentIcon, ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
import { createClient } from '@/lib/supabase/client';

const inputClass =
  'w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E5E5] rounded-xl text-[#0A0A0A] placeholder:text-gray-400 outline-none hover:border-gray-300 focus:border-gray-400 focus:ring-4 focus:ring-black/[0.03] transition-all';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const supabase = createClient();
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) {
      setError(err.message);
      setLoading(false);
    } else {
      router.push('/dashboard');
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F6F6F4] to-[#F0F0EE] flex flex-col items-center justify-center p-4">

      {/* Logo */}
      <div className="mb-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#0A0A0A] flex items-center justify-center">
          <HugeiconsIcon icon={SentIcon} size={15} className="text-white -rotate-12" strokeWidth={2} />
        </div>
        <span className="text-lg font-bold text-[#0A0A0A] tracking-tight">Pitchloop</span>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-2xl border border-[#ECECEC] shadow-card overflow-hidden">

        <div className="px-6 pt-6 pb-5">
          <h1 className="text-xl font-bold text-[#0A0A0A] tracking-tight">Welcome back</h1>
          <p className="text-sm text-gray-400 mt-1">Sign in to your Pitchloop account.</p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                tabIndex={-1}
              >
                <HugeiconsIcon icon={showPw ? ViewOffSlashIcon : ViewIcon} size={16} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 text-sm font-semibold text-white bg-[#0A0A0A] rounded-xl shadow-sm hover:bg-[#1A1A1A] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#0A0A0A] disabled:active:scale-100 mt-1"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div className="border-t border-[#F2F2F0] px-6 py-4 text-center">
          <p className="text-sm text-gray-400">
            Don&apos;t have an account?{' '}
            <Link href="/auth/signup" className="text-[#0A0A0A] font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      <p className="mt-6 text-xs text-gray-300 text-center">
        Your personal pitch &amp; outreach tracker
      </p>
    </div>
  );
}
