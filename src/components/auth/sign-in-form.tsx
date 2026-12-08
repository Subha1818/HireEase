"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { signInWithEmail, type AuthActionState } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};

export function SignInForm({ callbackUrl }: { callbackUrl?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotNote, setShowForgotNote] = useState(false);
  const [state, formAction, isPending] = useActionState(
    signInWithEmail,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      {callbackUrl && (
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
      )}

      <div className="space-y-1.5">
        <Label htmlFor="signin-email">Email</Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
            strokeWidth={1.75}
          />
          <Input
            id="signin-email"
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
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="signin-password">Password</Label>
          <button
            type="button"
            onClick={() => setShowForgotNote((prev) => !prev)}
            className="text-xs font-medium text-[var(--dash-muted)] hover:text-[var(--dash-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] rounded-sm cursor-pointer"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-muted)]"
            strokeWidth={1.75}
          />
          <Input
            id="signin-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            placeholder="Enter your password"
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

        {showForgotNote && (
          <p className="rounded-xl border border-[var(--dash-border)] bg-[var(--dash-bg)] px-3.5 py-2.5 text-xs text-[var(--dash-muted)]">
            If your account is linked to Google, sign in with Google below and
            update your password under <strong>My Profile</strong>.
          </p>
        )}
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
        {isPending ? "Signing in" : "Sign in"}
      </Button>
    </form>
  );
}
