import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { Leaf, Loader2, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import logo from "@/assets/glow-logo.png";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search["redirect"] === "string" ? (search["redirect"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign in to GlowVerse — Save Your Glow Journey" },
      {
        name: "description",
        content:
          "Create your free GlowVerse account to save skin scans, streaks, routines and personalised natural skincare plans.",
      },
      { property: "og:title", content: "Sign in to GlowVerse" },
      {
        property: "og:description",
        content: "Save your scans, streaks and personalised natural glow plans.",
      },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

function safePath(value: string | undefined) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

function AuthPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: "/auth" });
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  const destination = safePath(search.redirect);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: destination, replace: true });
    });
  }, [destination, navigate]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSent("We sent a password reset link to your inbox 💌");
        return;
      }

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: fullName.trim() },
          },
        });
        if (error) throw error;
        if (!data.session) {
          setSent("Almost there — confirm your email to activate your GlowVerse account ✨");
          return;
        }
        toast.success("Welcome to GlowVerse 🌸");
        void navigate({ to: "/onboarding", replace: true });
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      window.localStorage.setItem("glowverse-remember", remember ? "1" : "0");
      toast.success("You're in — let's glow 🌿");
      void navigate({ to: destination, replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      toast.error("Google sign-in failed. Please try again.");
      return;
    }
    if (result.redirected) return;
    void navigate({ to: destination, replace: true });
  }

  return (
    <div className="relative grid min-h-screen place-items-center bg-background px-4 py-12">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 gradient-glow opacity-50 blur-3xl"
      />
      <div className="glow-card animate-pop w-full max-w-md p-7">
        <div className="flex items-center gap-3">
          <img src={logo} alt="GlowVerse logo" width={44} height={44} className="size-11" />
          <div>
            <h1 className="font-display text-xl font-semibold">
              Glow<span className="text-gradient">Verse</span>
            </h1>
            <p className="text-xs text-muted-foreground">Nature over chemicals</p>
          </div>
        </div>

        {sent ? (
          <div className="mt-8 text-center">
            <Mail className="mx-auto size-8 text-primary" />
            <p className="mt-3 text-sm">{sent}</p>
            <button
              onClick={() => {
                setSent(null);
                setMode("signin");
              }}
              className="mt-6 w-full rounded-full border border-border py-3 text-sm font-semibold hover:bg-muted"
            >
              Back to sign in
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 flex rounded-full bg-muted p-1 text-sm">
              {(["signin", "signup"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setMode(item)}
                  className={`flex-1 rounded-full py-2 font-semibold transition-colors ${
                    mode === item
                      ? "gradient-primary text-primary-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item === "signin" ? "Sign in" : "Sign up"}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="mt-6 space-y-4">
              {mode === "signup" ? (
                <label className="block text-sm">
                  <span className="text-muted-foreground">Full name</span>
                  <input
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                    maxLength={80}
                    className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-3 outline-none focus:border-primary"
                  />
                </label>
              ) : null}

              <label className="block text-sm">
                <span className="text-muted-foreground">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  maxLength={255}
                  className="mt-1 w-full rounded-2xl border border-border bg-card/70 px-4 py-3 outline-none focus:border-primary"
                />
              </label>

              {mode !== "forgot" ? (
                <label className="block text-sm">
                  <span className="text-muted-foreground">Password</span>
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
              ) : null}

              {mode === "signin" ? (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(event) => setRemember(event.target.checked)}
                      className="size-4 accent-primary"
                    />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-full gradient-primary py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)] disabled:opacity-60"
              >
                {busy ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                {mode === "signup"
                  ? "Create my account"
                  : mode === "forgot"
                    ? "Send reset link"
                    : "Sign in"}
              </button>
            </form>

            {mode !== "forgot" ? (
              <>
                <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
                </div>
                <button
                  onClick={google}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold hover:bg-muted"
                >
                  <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                    <path
                      fill="currentColor"
                      d="M21.35 11.1H12v2.96h5.34c-.24 1.4-1.72 4.1-5.34 4.1-3.22 0-5.84-2.66-5.84-5.94S8.78 6.28 12 6.28c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.78 3.77 14.6 2.9 12 2.9 6.94 2.9 2.84 7 2.84 12.06S6.94 21.2 12 21.2c5.9 0 8.8-4.14 8.8-8.32 0-.62-.08-1.1-.18-1.78Z"
                    />
                  </svg>
                  Continue with Google
                </button>
              </>
            ) : null}

            <p className="mt-6 flex gap-2 text-xs text-muted-foreground">
              <Leaf className="mt-0.5 size-3.5 shrink-0 text-primary" />
              Your details are stored privately and used only to personalise wellness guidance —
              never a medical diagnosis.
            </p>
          </>
        )}
      </div>
    </div>
  );
}