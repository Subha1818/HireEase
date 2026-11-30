"use client";

import { useActionState, useState } from "react";
import { Check, MapPin, Phone } from "lucide-react";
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

export function OnboardingForm() {
  const [role, setRole] = useState<SelectableRole>("HIRER");
  const [state, formAction, isPending] = useActionState(
    completeOnboarding,
    initialState
  );

  return (
    <form action={formAction} className="space-y-8">
      <input type="hidden" name="role" value={role} />

      <div className="space-y-3">
        <Label className="text-base font-medium text-foreground">
          How will you use HireEase
        </Label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setRole("HIRER")}
            aria-pressed={role === "HIRER"}
            className={cn(
              "group relative flex flex-col items-start gap-4 rounded-2xl border p-6 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 cursor-pointer",
              role === "HIRER"
                ? "border-primary bg-primary/[0.04]"
                : "border-border bg-surface hover:bg-surface-muted/60"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 14.5 16 5l11 9.5"
                    stroke="#6C4DF6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 12.5V26h16V12.5"
                    stroke="#6C4DF6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="13"
                    y="18"
                    width="6"
                    height="8"
                    rx="1.5"
                    fill="#FFC83D"
                  />
                </svg>
              </div>
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border transition-colors",
                  role === "HIRER"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-transparent"
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-base font-semibold text-foreground">
                I want to hire
              </p>
              <p className="text-sm text-foreground-secondary leading-relaxed">
                Find reliable drivers or maids for your household schedule.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setRole("PROVIDER")}
            aria-pressed={role === "PROVIDER"}
            className={cn(
              "group relative flex flex-col items-start gap-4 rounded-2xl border p-6 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 cursor-pointer",
              role === "PROVIDER"
                ? "border-secondary bg-secondary-soft/60"
                : "border-border bg-surface hover:bg-surface-muted/60"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-soft">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="10"
                    stroke="#FF6B4A"
                    strokeWidth="2.2"
                  />
                  <circle cx="16" cy="16" r="2.5" fill="#14B8A6" />
                  <path
                    d="M6.5 14h19M16 18.5V26"
                    stroke="#FF6B4A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border transition-colors",
                  role === "PROVIDER"
                    ? "border-secondary bg-secondary text-secondary-foreground"
                    : "border-border bg-surface text-transparent"
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-base font-semibold text-foreground">
                I want to work
              </p>
              <p className="text-sm text-foreground-secondary leading-relaxed">
                Offer driving or home care services to families nearby.
              </p>
            </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <div className="relative">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted"
              strokeWidth={1.5}
            />
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="98765 43210"
              className="pl-10 tabular-nums"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted"
              strokeWidth={1.5}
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

      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-secondary/30 bg-secondary-soft px-4 py-3 text-sm text-[#A9341B]"
        >
          {state.error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending ? "Saving your profile..." : "Continue to dashboard"}
      </Button>
    </form>
  );
}
