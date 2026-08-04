ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS last_reward_date date,
  ADD COLUMN IF NOT EXISTS reward_streak integer NOT NULL DEFAULT 0;