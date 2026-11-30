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
        <Label className="text-base font-bold text-ink">
          How will you use HireEase
        </Label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setRole("HIRER")}
            aria-pressed={role === "HIRER"}
            className={cn(
              "group relative flex flex-col items-start gap-4 rounded-2xl border border-border p-5 text-left transition-[transform,box-shadow,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taxi cursor-pointer",
              role === "HIRER"
                ? "bg-lime shadow-[4px_4px_0_0_#1A1A1A]"
                : "bg-white hover:bg-surface"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 14.5 16 5l11 9.5"
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 12.5V26h16V12.5"
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="13"
                    y="18"
                    width="6"
                    height="8"
                    rx="1"
                    fill="var(--lime)"
                  />
                </svg>
              </div>
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border border-border transition-colors",
                  role === "HIRER"
                    ? "bg-ink text-white"
                    : "bg-white text-transparent"
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </div>

            <div className="space-y-1">
              <p className="font-semibold text-lg font-bold text-ink">
                I want to hire
              </p>
              <p className="text-sm font-medium text-ink/80 leading-relaxed">
                Find reliable drivers or maids for your household schedule.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setRole("PROVIDER")}
            aria-pressed={role === "PROVIDER"}
            className={cn(
              "group relative flex flex-col items-start gap-4 rounded-2xl border border-border p-5 text-left transition-[transform,box-shadow,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taxi cursor-pointer",
              role === "PROVIDER"
                ? "bg-surface shadow-[4px_4px_0_0_#1A1A1A]"
                : "bg-white hover:bg-surface"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="10"
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                  />
                  <circle cx="16" cy="16" r="2.5" fill="var(--lime-text)" />
                  <path
                    d="M6.5 14h19M16 18.5V26"
                    stroke="var(--ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border border-border transition-colors",
                  role === "PROVIDER"
                    ? "bg-ink text-white"
                    : "bg-white text-transparent"
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </div>

            <div className="space-y-1">
              <p className="font-semibold text-lg font-bold text-ink">
                I want to work
              </p>
              <p className="text-sm font-medium text-ink/80 leading-relaxed">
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
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
              strokeWidth={2}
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

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <div className="relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink"
              strokeWidth={2}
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
          className="rounded-2xl border border-border bg-danger px-4 py-3 text-sm font-semibold text-white"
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
