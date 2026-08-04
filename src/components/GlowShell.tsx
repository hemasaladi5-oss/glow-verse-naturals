import { Link, useNavigate } from "@tanstack/react-router";
import { Leaf, LogOut, Moon, ScanFace, Sparkle, Sun, User } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";

import logo from "@/assets/glow-logo.png";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/lib/glow-db";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/scan", label: "Face Scan" },
  { to: "/healing", label: "Healing Plan" },
  { to: "/ayurveda", label: "Ayurveda" },
  { to: "/face-yoga", label: "Face Yoga" },
  { to: "/ingredients", label: "Ingredients" },
  { to: "/nutrition", label: "Glow Within" },
  { to: "/programs", label: "Programs" },
  { to: "/hacks", label: "Beauty Hacks" },
  { to: "/chat", label: "AI Friend" },
  { to: "/doctors", label: "Find a Doctor" },
] as const;

function AccountButton() {
  const session = useSession();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", search: { redirect: undefined }, replace: true });
  }

  if (session === undefined) return null;

  if (!session) {
    return (
      <Link
        to="/auth"
        search={{ redirect: undefined }}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted"
      >
        <User className="size-4" /> Sign in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        to="/profile"
        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm font-semibold hover:bg-muted"
      >
        <User className="size-4" />
        <span className="hidden sm:inline">Profile</span>
      </Link>
      <Link
        to="/progress"
        className="hidden rounded-full border border-border px-3 py-2 text-sm font-semibold hover:bg-muted sm:inline-flex"
      >
        Progress
      </Link>
      <button
        onClick={signOut}
        aria-label="Sign out"
        className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground hover:bg-muted"
      >
        <LogOut className="size-4" />
      </button>
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("glowverse-theme");
    const isDark = stored === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("glowverse-theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="glow-card grid size-10 shrink-0 place-items-center rounded-full text-foreground transition-colors hover:text-primary"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function GlowShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 gradient-glow opacity-40 blur-3xl"
      />
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <img src={logo} alt="GlowVerse logo" width={40} height={40} className="size-9 shrink-0" />
            <span className="truncate font-display text-lg font-semibold">
              Glow<span className="text-gradient">Verse</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/scan"
              className="hidden items-center gap-2 rounded-full gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-float)] sm:inline-flex"
            >
              <ScanFace className="size-4" /> Scan skin
            </Link>
            <AccountButton />
            <ThemeToggle />
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-3 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "bg-primary/15 text-primary" }}
              className="shrink-0 rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

      <footer className="mx-auto max-w-6xl px-4 pb-12 pt-4 text-sm text-muted-foreground">
        <div className="glow-card p-5">
          <p className="flex items-center gap-2 font-semibold text-foreground">
            <Leaf className="size-4 text-secondary-foreground" /> Nature over chemicals
          </p>
          <p className="mt-2">
            GlowVerse identifies visible cosmetic skin concerns and shares natural wellness
            guidance only — this is not a medical diagnosis. Always patch-test new ingredients, and
            see a qualified dermatologist for severe or persistent skin problems.
          </p>
        </div>
      </footer>
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-6">
      {eyebrow ? (
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <Sparkle className="size-3" /> {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-2 max-w-2xl text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}