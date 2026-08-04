import { Gift, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Confetti } from "@/components/GlowUI";
import { GlowPopup } from "@/components/GlowMotion";
import { useDailyReward, useSession } from "@/lib/glow-db";
import { rewardLadder } from "@/lib/glow-rewards";

/** Animated daily login reward chest with a 7-day ladder. */
export function DailyReward() {
  const session = useSession();
  const { ready, claimedToday, streak, reward, claim } = useDailyReward();
  const [burst, setBurst] = useState(0);
  const [popup, setPopup] = useState<string | null>(null);

  if (!session || !ready) return null;

  const dayInWeek = ((streak - 1) % rewardLadder.length) + 1;

  async function open() {
    try {
      const won = await claim.mutateAsync();
      setBurst((count) => count + 1);
      setPopup(`${won.emoji} ${won.title} — ${won.gift}`);
      toast.success(`+${won.points} glow points!`);
    } catch {
      toast.error("Could not open your gift. Try again.");
    }
  }

  return (
    <section className="glow-card mt-6 overflow-hidden">
      <Confetti trigger={burst} />
      <GlowPopup
        open={Boolean(popup)}
        emoji="🎁"
        title="Daily reward unlocked!"
        message={popup ?? undefined}
        onClose={() => setPopup(null)}
      />

      <div className="flex flex-wrap items-center gap-5 gradient-glow p-6">
        <button
          type="button"
          onClick={() => void open()}
          disabled={claimedToday || claim.isPending}
          aria-label={claimedToday ? "Reward already claimed today" : "Open today's reward"}
          className={`grid size-20 shrink-0 place-items-center rounded-3xl border border-white/50 bg-card/70 text-4xl shadow-[var(--shadow-float)] transition-transform ${
            claimedToday ? "opacity-70" : "animate-float hover:scale-110 active:scale-95"
          }`}
        >
          {claimedToday ? reward.emoji : "🎁"}
        </button>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Daily login reward
          </p>
          <p className="mt-1 font-display text-2xl">
            {claimedToday ? `${reward.title} claimed 🌸` : "Tap the gift to open day " + dayInWeek}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {claimedToday
              ? `${reward.gift} · come back tomorrow for day ${dayInWeek === 7 ? 1 : dayInWeek + 1}`
              : `Login streak: ${streak} day${streak === 1 ? "" : "s"} · today's gift is worth ${reward.points} glow points`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 p-5 sm:grid-cols-7">
        {rewardLadder.map((item) => {
          const unlocked = item.day < dayInWeek || (item.day === dayInWeek && claimedToday);
          const isToday = item.day === dayInWeek && !claimedToday;
          return (
            <div
              key={item.day}
              className={`rounded-2xl border p-3 text-center transition-all duration-300 ${
                unlocked
                  ? "border-emerald-400/60 bg-emerald-400/10"
                  : isToday
                    ? "animate-pop border-primary bg-primary/10"
                    : "border-border/70 bg-muted/40"
              }`}
            >
              <span className="block text-xl">
                {unlocked || isToday ? item.emoji : <Lock className="mx-auto size-4 text-muted-foreground" />}
              </span>
              <span className="mt-1 block text-[11px] text-muted-foreground">Day {item.day}</span>
              <span className="block text-[11px] font-semibold">+{item.points}</span>
            </div>
          );
        })}
      </div>

      <p className="flex items-center gap-2 px-5 pb-5 text-xs text-muted-foreground">
        <Gift className="size-3.5 shrink-0 text-primary" />
        Seven days in a row unlocks the Glow Crown bonus. Miss a day and the ladder restarts at day 1.
      </p>
    </section>
  );
}
