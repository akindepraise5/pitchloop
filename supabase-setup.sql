-- Pitchloop — Supabase setup. Safe to run or re-run.
-- Paste this into your Supabase project's SQL Editor.

-- 1. Pitches table
CREATE TABLE IF NOT EXISTS public.pitches (
  id                  UUID         DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id             UUID         REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  company_name        TEXT         NOT NULL,
  contact_person      TEXT,
  platform            TEXT,
  contact_info        TEXT,
  pitch_type          TEXT,
  status              TEXT         NOT NULL DEFAULT 'To pitch',
  date_pitched        TEXT,
  next_follow_up_date TEXT,
  next_action         TEXT,
  notes               TEXT,
  created_at          TIMESTAMPTZ  DEFAULT NOW() NOT NULL,
  updated_at          TIMESTAMPTZ  DEFAULT NOW() NOT NULL
);

-- 2. Row Level Security — each user can only access their own rows
ALTER TABLE public.pitches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage their own pitches" ON public.pitches;
CREATE POLICY "Users can manage their own pitches"
  ON public.pitches FOR ALL
  USING      (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 3. Auto-update updated_at on every row change
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS pitches_set_updated_at ON public.pitches;
CREATE TRIGGER pitches_set_updated_at
  BEFORE UPDATE ON public.pitches
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Index for per-user queries
CREATE INDEX IF NOT EXISTS pitches_user_id_idx ON public.pitches (user_id);
