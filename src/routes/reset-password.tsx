import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { KeyRound, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a New Password — GlowVerse" },
      {
        name: "description",
        content: "Choose a new password for your GlowVerse account and get back to your glow plan.",
      },
      { property: "og:title", content: "Set a new GlowVerse password" },
      { property: "og:description", content: "Securely reset your GlowVerse account password." },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes("type=recovery")) {
      setReady(true);
      return;
    }
    void supabase.auth.getSession().then(({ data }) => setReady(Boolean(data.session)));
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success("Password updated — welcome back 🌸");
      void navigate({ to: "/", replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update the password");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative grid min-h-screen place-items-center bg-background px-4">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 gradient-glow opacity-50 blur-3xl"
      />
      <div className="glow-card w-full max-w-md p-7">
        <h1 className="flex items-center gap-2 font-display text-xl font-semibold">
          <KeyRound className="size-5 text-primary" /> Set a new password
        </h1>
        {ready ? (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm">
              <span className="text-muted-foreground">New password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
                maxLength={72}
                className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-3 outline-none focus:border-primary"
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="flex w-full items-center justify-center gap-2 rounded-full gradient-primary py-3 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="size-4 animate-spin" /> : null} Update password
            </button>
          </form>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            This reset link looks expired. Request a new one from the sign-in page.
          </p>
        )}
      </div>
    </div>
  );
}