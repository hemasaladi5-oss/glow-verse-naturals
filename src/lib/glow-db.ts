/** Client-side data hooks for the signed-in user's GlowVerse data (RLS scoped). */
import type { Session } from "@supabase/supabase-js";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

import { rewardForStreak } from "./glow-rewards";
import { todayKey } from "./wellness";

export type Profile = {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  age: number | null;
  gender: string | null;
  height_cm: number | null;
  weight_kg: number | null;
  country: string | null;
  city: string | null;
  time_zone: string | null;
  skin_type: string | null;
  skin_goals: string[];
  water_intake_l: number | null;
  sleep_hours: number | null;
  stress_level: string | null;
  exercise_frequency: string | null;
  screen_time_hours: number | null;
  sun_exposure: string | null;
  smoking: string | null;
  alcohol: string | null;
  health_conditions: string[];
  allergies: string | null;
  medications: string | null;
  pregnancy: boolean;
  glow_points: number;
  onboarded: boolean;
  last_reward_date: string | null;
  reward_streak: number;
};

export type ScanRow = {
  id: string;
  skin_type: string | null;
  health_score: number | null;
  summary: string | null;
  result: Record<string, unknown>;
  image_url: string | null;
  created_at: string;
};

/** Reactive Supabase session; `undefined` while loading. */
export function useSession() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active) setSession(data.session);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return session;
}

export function useProfile() {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["profile", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId!)
        .maybeSingle();
      if (error) throw error;
      return (data as Profile | null) ?? null;
    },
  });
}

export function useUpdateProfile() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (patch: Partial<Profile>) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      // Upsert on the primary key so the row is created when the signup trigger
      // hasn't produced one yet, and return the saved row so the cache holds
      // exactly what the database stored (no optimistic drift after refresh).
      const { data, error } = await supabase
        .from("profiles")
        .upsert({ id: userId, ...patch }, { onConflict: "id" })
        .select("*")
        .single();
      if (error) throw error;
      return data as unknown as Profile;
    },
    onSuccess: (saved) => {
      const userId = session?.user.id;
      if (saved && userId) queryClient.setQueryData(["profile", userId], saved);
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export function useScans(limit = 20) {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["scans", userId, limit],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("scans")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return (data ?? []) as unknown as ScanRow[];
    },
  });
}

export function useSaveScan() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (scan: {
      skinType?: string;
      healthScore?: number;
      summary?: string;
      /** Original captured selfie (data URL) — stored untouched for comparison. */
      imageUrl?: string;
      result: unknown;
    }) => {
      const userId = session?.user.id;
      if (!userId) return;
      const { error } = await supabase.from("scans").insert({
        user_id: userId,
        skin_type: scan.skinType ?? null,
        health_score: scan.healthScore ?? null,
        summary: scan.summary ?? null,
        image_url: scan.imageUrl ?? null,
        result: scan.result as never,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["scans"] }),
  });
}

export type HabitLog = { log_date: string; kind: string; value: number };

/** Daily login reward: claim once a day, streak continues if yesterday was claimed. */
export function useDailyReward() {
  const session = useSession();
  const queryClient = useQueryClient();
  const { data: profile } = useProfile();

  const today = todayKey();
  const claimedToday = profile?.last_reward_date === today;
  const pendingStreak =
    profile?.last_reward_date === todayKey(new Date(Date.now() - 86_400_000))
      ? (profile?.reward_streak ?? 0) + 1
      : 1;
  const streak = claimedToday ? (profile?.reward_streak ?? 1) : pendingStreak;
  const reward = rewardForStreak(streak);

  const claim = useMutation({
    mutationFn: async () => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      const { error } = await supabase
        .from("profiles")
        .update({
          last_reward_date: today,
          reward_streak: pendingStreak,
          glow_points: (profile?.glow_points ?? 0) + reward.points,
        })
        .eq("id", userId);
      if (error) throw error;
      return reward;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["profile"] }),
  });

  return {
    ready: Boolean(profile),
    claimedToday,
    streak,
    reward,
    claim,
  };
}

export function useHabitLogs(days = 30) {
  const session = useSession();
  const userId = session?.user.id;
  const since = new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);

  return useQuery({
    queryKey: ["habits", userId, days],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("habit_logs")
        .select("log_date, kind, value")
        .gte("log_date", since)
        .order("log_date");
      if (error) throw error;
      return (data ?? []) as unknown as HabitLog[];
    },
  });
}

export function useSetHabit() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      kind,
      value,
      date = todayKey(),
    }: {
      kind: string;
      value: number;
      date?: string;
    }) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      const { error } = await supabase
        .from("habit_logs")
        .upsert(
          { user_id: userId, kind, value, log_date: date },
          { onConflict: "user_id,log_date,kind" },
        );
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["habits"] }),
  });
}

export type Streak = {
  kind: string;
  current_count: number;
  longest_count: number;
  last_date: string | null;
};

export function useStreaks() {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["streaks", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("streaks")
        .select("kind, current_count, longest_count, last_date");
      if (error) throw error;
      return (data ?? []) as unknown as Streak[];
    },
  });
}

/** Marks a habit done today and advances (or resets) its streak. */
export function useCheckInStreak() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (kind: string) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      const today = todayKey();
      const yesterday = todayKey(new Date(Date.now() - 86_400_000));

      const { data: existing } = await supabase
        .from("streaks")
        .select("current_count, longest_count, last_date")
        .eq("kind", kind)
        .maybeSingle();

      const row = existing as Streak | null;
      if (row?.last_date === today) return { alreadyDone: true, current: row.current_count };

      const current = row?.last_date === yesterday ? (row?.current_count ?? 0) + 1 : 1;
      const longest = Math.max(current, row?.longest_count ?? 0);

      const { error } = await supabase.from("streaks").upsert(
        {
          user_id: userId,
          kind,
          current_count: current,
          longest_count: longest,
          last_date: today,
        },
        { onConflict: "user_id,kind" },
      );
      if (error) throw error;

      // Glow points reward: 10 per check-in.
      const { data: profile } = await supabase
        .from("profiles")
        .select("glow_points")
        .eq("id", userId)
        .maybeSingle();
      const points = ((profile as { glow_points?: number } | null)?.glow_points ?? 0) + 10;
      await supabase.from("profiles").update({ glow_points: points }).eq("id", userId);

      return { alreadyDone: false, current };
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["streaks"] });
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}

export type Favorite = { id: string; kind: string; item_id: string; label: string | null };

export function useFavorites() {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["favorites", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.from("favorites").select("id, kind, item_id, label");
      if (error) throw error;
      return (data ?? []) as unknown as Favorite[];
    },
  });
}

export function useToggleFavorite() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      kind,
      itemId,
      label,
      on,
    }: {
      kind: string;
      itemId: string;
      label?: string;
      on: boolean;
    }) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      if (on) {
        const { error } = await supabase
          .from("favorites")
          .upsert(
            { user_id: userId, kind, item_id: itemId, label: label ?? null },
            { onConflict: "user_id,kind,item_id" },
          );
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("kind", kind)
          .eq("item_id", itemId);
        if (error) throw error;
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["favorites"] }),
  });
}

export type Reminder = { kind: string; times: string[]; enabled: boolean };

export function useReminders() {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["reminders", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.from("reminders").select("kind, times, enabled");
      if (error) throw error;
      return (data ?? []) as unknown as Reminder[];
    },
  });
}

export function useUpsertReminder() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reminder: Reminder) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      const { error } = await supabase
        .from("reminders")
        .upsert({ user_id: userId, ...reminder }, { onConflict: "user_id,kind" });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reminders"] }),
  });
}

export function useTaskCompletions(date = todayKey()) {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["tasks", userId, date],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("task_completions")
        .select("task_key")
        .eq("day_date", date);
      if (error) throw error;
      return ((data ?? []) as unknown as { task_key: string }[]).map((row) => row.task_key);
    },
  });
}

export function useToggleTask(date = todayKey()) {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ taskKey, on }: { taskKey: string; on: boolean }) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      if (on) {
        const { error } = await supabase
          .from("task_completions")
          .upsert(
            { user_id: userId, task_key: taskKey, day_date: date },
            { onConflict: "user_id,task_key,day_date" },
          );
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("task_completions")
          .delete()
          .eq("task_key", taskKey)
          .eq("day_date", date);
        if (error) throw error;
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

/** All completions whose task_key starts with a prefix, across every date. */
export function usePrefixedCompletions(prefix: string) {
  const session = useSession();
  const userId = session?.user.id;

  return useQuery({
    queryKey: ["prefixed-tasks", userId, prefix],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("task_completions")
        .select("task_key, day_date")
        .like("task_key", `${prefix}%`);
      if (error) throw error;
      return (data ?? []) as unknown as { task_key: string; day_date: string }[];
    },
  });
}

/** Marks/unmarks any keyed task and awards glow points on completion. */
export function useMarkTask() {
  const session = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      taskKey,
      on,
      points = 5,
    }: {
      taskKey: string;
      on: boolean;
      points?: number;
    }) => {
      const userId = session?.user.id;
      if (!userId) throw new Error("Not signed in");
      const today = todayKey();

      if (on) {
        const { error } = await supabase
          .from("task_completions")
          .upsert(
            { user_id: userId, task_key: taskKey, day_date: today },
            { onConflict: "user_id,task_key,day_date" },
          );
        if (error) throw error;

        if (points > 0) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("glow_points")
            .eq("id", userId)
            .maybeSingle();
          const next = ((profile as { glow_points?: number } | null)?.glow_points ?? 0) + points;
          await supabase.from("profiles").update({ glow_points: next }).eq("id", userId);
        }
      } else {
        const { error } = await supabase
          .from("task_completions")
          .delete()
          .eq("task_key", taskKey);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["prefixed-tasks"] });
      void queryClient.invalidateQueries({ queryKey: ["tasks"] });
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}