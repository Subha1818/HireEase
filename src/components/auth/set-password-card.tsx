"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Eye, EyeOff, Lock } from "lucide-react";
import { setAccountPassword, type AuthActionState } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: AuthActionState = {};

export function SetPasswordCard({ hasPassword }: { hasPassword: boolean }) {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(
    setAccountPassword,
    initialState
  );

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-[15px] font-semibold text-ink">
            {hasPassword ? "Change login password" : "Set a password for email login"}
          </CardTitle>
          {hasPassword && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-status-accepted">
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Password set</span>
            </span>
          )}
        </div>
        <p className="text-xs text-text-secondary">
          {hasPassword
            ? "Update the password you use to sign in with your email address."
            : "You signed in with Google. Set a password so you can also log in with email and password on any computer."}
        </p>
      </CardHeader>

      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="new-password">New password</Label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                  strokeWidth={1.75}
                />
                <Input
                  id="new-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  className="pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-text-secondary hover:text-ink cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirm-password">Confirm password</Label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
                  strokeWidth={1.75}
                />
                <Input
                  id="confirm-password"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Re-enter password"
                  className="pl-10"
                />
              </div>
            </div>
          </div>

          {state.error && (
            <p
              role="alert"
              className="rounded-[10px] border border-status-danger/25 bg-status-danger-bg px-3.5 py-2.5 text-xs font-medium text-status-danger"
            >
              {state.error}
            </p>
          )}

          {state.success && (
            <p
              role="status"
              className="rounded-[10px] border border-status-accepted/25 bg-status-accepted-bg px-3.5 py-2.5 text-xs font-medium text-status-accepted"
            >
              {state.success}
            </p>
          )}

          <div className="flex justify-end">
            <Button type="submit" variant="secondary" size="sm" loading={isPending}>
              {hasPassword ? "Update password" : "Save password"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
