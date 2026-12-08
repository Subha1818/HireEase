"use client";

import { useActionState, useState } from "react";
import { Briefcase, Check, Home, Lock, MapPin, Phone } from "lucide-react";
import {
  completeOnboarding,
  type OnboardingState,
} from "@/actions/onboarding";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type SelectableRole = "HIRER" | "PROVIDER";

const initialState: OnboardingState = {};

export function OnboardingForm({
  showPasswordField = false,
}: {
  showPasswordField?: boolean;
}) {
  const [role, setRole] = useState<SelectableRole>("HIRER");
  const [state, formAction, isPending] = useActionState(
    completeOnboarding,
    initialState
  );

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="role" value={role} />

      <div className="space-y-2.5">
        <Label className="text-sm font-medium text-ink">
          How will you use HireEase
        </Label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setRole("HIRER")}
            aria-pressed={role === "HIRER"}
            className={cn(
              "relative flex flex-col items-start gap-3 rounded-[14px] bg-card p-5 text-left text-ink transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 cursor-pointer",
              role === "HIRER"
                ? "border-2 border-ink"
                : "border border-border hover:border-border-strong"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-inset text-ink">
                <Home className="h-5 w-5" strokeWidth={1.75} />
              </span>
              {role === "HIRER" && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-[15px] font-semibold text-ink">
                I want to hire
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                Find reliable drivers or maids for your household schedule.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setRole("PROVIDER")}
            aria-pressed={role === "PROVIDER"}
            className={cn(
              "relative flex flex-col items-start gap-3 rounded-[14px] bg-card p-5 text-left text-ink transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 cursor-pointer",
              role === "PROVIDER"
                ? "border-2 border-ink"
                : "border border-border hover:border-border-strong"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-inset text-ink">
                <Briefcase className="h-5 w-5" strokeWidth={1.75} />
              </span>
              {role === "PROVIDER" && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-[15px] font-semibold text-ink">
                I want to work
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                Offer driving or home care services to families nearby.
              </p>
            </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone number</Label>
          <div className="relative">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
              strokeWidth={1.75}
            />
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="98765 43210"
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="city">City</Label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
              strokeWidth={1.75}
            />
            <Input
              id="city"
              name="city"
              type="text"
              required
              placeholder="Bengaluru"
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {showPasswordField && (
        <div className="space-y-1.5">
          <Label htmlFor="onboarding-password">
            Password for email login{" "}
            <span className="font-normal text-text-secondary">(optional)</span>
          </Label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
              strokeWidth={1.75}
            />
            <Input
              id="onboarding-password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="At least 8 characters — lets you sign in without Google"
              className="pl-10"
            />
          </div>
        </div>
      )}

      {state.error && (
        <p
          role="alert"
          className="rounded-[10px] border border-status-danger/25 bg-status-danger-bg px-4 py-3 text-sm font-medium text-status-danger"
        >
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" loading={isPending} className="w-full">
        {isPending ? "Saving your profile..." : "Continue to dashboard"}
      </Button>
    </form>
  );
}
