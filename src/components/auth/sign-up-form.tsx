"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { signUpWithEmail, type AuthActionState } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const initialState: AuthActionState = {};

export function SignUpForm() {
  const [role, setRole] = useState<"HIRER" | "PROVIDER">("HIRER");
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(
    signUpWithEmail,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="role" value={role} />

      {/* Segmented pill selector */}
      <div
        role="radiogroup"
        aria-label="Account type"
        className="grid grid-cols-2 gap-1.5 rounded-full border border-[var(--dash-border)] bg-[var(--dash-bg)] p-1"
      >
        <button
          type="button"
          role="radio"
          aria-checked={role === "HIRER"}
          onClick={() => setRole("HIRER")}
          className={cn(
            "min-h-[40px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
            role === "HIRER"
              ? "bg-[var(--dash-ink)] text-white"
              : "text-[var(--dash-muted)] hover:text-[var(--dash-ink)]"
          )}
        >
          I want to hire
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={role === "PROVIDER"}
          onClick={() => setRole("PROVIDER")}
          className={cn(
            "min-h-[40px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
            role === "PROVIDER"
              ? "bg-[var(--dash-ink)] text-white"
              : "text-[var(--dash-muted)] hover:text-[var(--dash-ink)]"
          )}
        >
          I&apos;m a driver or maid
        </button>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="signup-name">Full name</Label>
        <div className="relative">
          <User
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
            strokeWidth={1.75}
          />
          <Input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Subhajit Patra"
            className="h-[52px] rounded-2xl border-[var(--dash-border)] bg-[var(--dash-surface)] pl-11 focus-visible:border-[var(--dash-ink)] focus-visible:ring-2 focus-visible:ring-[var(--dash-lime)]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="signup-email">Email</Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
            strokeWidth={1.75}
          />
          <Input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="h-[52px] rounded-2xl border-[var(--dash-border)] bg-[var(--dash-surface)] pl-11 focus-visible:border-[var(--dash-ink)] focus-visible:ring-2 focus-visible:ring-[var(--dash-lime)]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="signup-password">Password</Label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
            strokeWidth={1.75}
          />
          <Input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="At least 8 characters"
            className="h-[52px] rounded-2xl border-[var(--dash-border)] bg-[var(--dash-surface)] pl-11 pr-12 focus-visible:border-[var(--dash-ink)] focus-visible:ring-2 focus-visible:ring-[var(--dash-lime)]"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--dash-muted)] hover:bg-[var(--dash-bg)] hover:text-[var(--dash-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {state.error && (
        <p
          role="alert"
          className="rounded-2xl border border-status-danger/25 bg-status-danger-bg px-4 py-3 text-xs font-medium text-status-danger"
        >
          {state.error}
        </p>
      )}

      <Button
        type="submit"
        loading={isPending}
        className="h-[52px] w-full rounded-full font-semibold"
      >
        {isPending ? "Creating account" : "Create account"}
      </Button>
    </form>
  );
}
