"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { RateUnit } from "@prisma/client";
import { createBookingAction } from "@/actions/bookings";
import {
  DAY_OPTIONS,
  RATE_UNIT_LABELS,
} from "@/lib/validations/provider-profile";
import {
  bookingRequestSchema,
  type BookingRequestInput,
} from "@/lib/validations/booking";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface BookingRequestFormProps {
  providerProfileId: string;
  providerAvailableDays: string[];
  providerFrom: string;
  providerTo: string;
  rateAmount: number;
  rateUnit: RateUnit;
  defaultCity: string;
  defaultAddress?: string;
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function computeEstimatedCost(
  rateAmount: number,
  rateUnit: RateUnit,
  engagement: "ONE_TIME" | "ONGOING",
  startDate: string,
  endDate: string | null | undefined,
  startTime: string,
  endTime: string,
  workDaysCount: number
): string {
  if (rateUnit === "MONTH") {
    return `₹${rateAmount.toLocaleString("en-IN")} per month (approx. ₹${Math.round(
      rateAmount / 4
    ).toLocaleString("en-IN")} / week)`;
  }

  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  const hoursPerShift = Math.max(
    1,
    ((eh * 60 + em) - (sh * 60 + sm)) / 60
  );

  if (engagement === "ONE_TIME" && startDate && endDate && endDate > startDate) {
    const start = new Date(`${startDate}T00:00:00Z`).getTime();
    const end = new Date(`${endDate}T00:00:00Z`).getTime();
    const spanDays = Math.max(1, Math.round((end - start) / 86400000));

    if (rateUnit === "DAY") {
      return `Est. ₹${(rateAmount * spanDays).toLocaleString("en-IN")} for ${spanDays} ${spanDays === 1 ? "day" : "days"}`;
    }
    if (rateUnit === "HOUR") {
      const est = Math.round(rateAmount * hoursPerShift * spanDays);
      return `Est. ₹${est.toLocaleString("en-IN")} (${hoursPerShift.toFixed(1).replace(/\.0$/, "")} hrs/day × ${spanDays} days)`;
    }
  }

  if (rateUnit === "DAY") {
    const weekly = rateAmount * Math.max(1, workDaysCount);
    return `Est. ₹${weekly.toLocaleString("en-IN")} per week (${workDaysCount} days/wk)`;
  }

  const perDay = Math.round(rateAmount * hoursPerShift);
  return `Est. ₹${perDay.toLocaleString("en-IN")} per shift (${hoursPerShift.toFixed(1).replace(/\.0$/, "")} hrs/day)`;
}

export function BookingRequestForm({
  providerProfileId,
  providerAvailableDays,
  providerFrom,
  providerTo,
  rateAmount,
  rateUnit,
  defaultCity,
  defaultAddress = "",
}: BookingRequestFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const availableSet = new Set(providerAvailableDays);

  const form = useForm<BookingRequestInput>({
    resolver: zodResolver(bookingRequestSchema),
    mode: "onTouched",
    defaultValues: {
      engagement: "ONGOING",
      startDate: getTomorrowIso(),
      endDate: "",
      workDays: providerAvailableDays,
      startTime: providerFrom,
      endTime: providerTo,
      address: defaultAddress,
      locality: "",
      city: defaultCity,
      message: "",
    },
  });

  const {
    register,
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors },
  } = form;

  const engagement = useWatch({ control, name: "engagement" });
  const startDate = useWatch({ control, name: "startDate" }) ?? "";
  const endDate = useWatch({ control, name: "endDate" }) ?? "";
  const workDays = useWatch({ control, name: "workDays" }) ?? [];
  const startTime = useWatch({ control, name: "startTime" }) ?? providerFrom;
  const endTime = useWatch({ control, name: "endTime" }) ?? providerTo;
  const message = useWatch({ control, name: "message" }) ?? "";

  function toggleWorkDay(day: string) {
    if (!availableSet.has(day)) return;
    const next = workDays.includes(day)
      ? workDays.filter((d) => d !== day)
      : [...workDays, day];
    setValue("workDays", next, { shouldValidate: true });
  }

  const estimateText = computeEstimatedCost(
    rateAmount,
    rateUnit,
    engagement,
    startDate,
    endDate,
    startTime,
    endTime,
    workDays.length
  );

  function onSubmit(values: BookingRequestInput) {
    setServerError(null);
    startTransition(async () => {
      const result = await createBookingAction(providerProfileId, values);

      if (!result.success) {
        setServerError(result.error);
        if (result.fieldErrors) {
          for (const [field, msg] of Object.entries(result.fieldErrors)) {
            setError(field as keyof BookingRequestInput, { message: msg });
          }
        }
        return;
      }

      router.push(`/dashboard/bookings/${result.bookingId}`);
    });
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border bg-surface">
        <CardTitle className="font-semibold text-2xl font-extrabold">
          Send a hire request
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label>Engagement type</Label>
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { value: "ONGOING", label: "Ongoing" },
                  { value: "ONE_TIME", label: "One-time" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={engagement === opt.value}
                  onClick={() =>
                    setValue("engagement", opt.value, { shouldValidate: true })
                  }
                  className={cn(
                    "h-11 rounded-2xl border border-border text-sm font-bold transition-colors cursor-pointer",
                    engagement === opt.value
                      ? "bg-lime text-ink"
                      : "bg-white text-ink hover:bg-surface"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start date</Label>
              <Input id="startDate" type="date" {...register("startDate")} />
              {errors.startDate && (
                <p className="text-xs font-semibold text-danger">
                  {errors.startDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">
                End date{" "}
                {engagement === "ONGOING" ? "(optional)" : "(required)"}
              </Label>
              <Input id="endDate" type="date" {...register("endDate")} />
              {errors.endDate && (
                <p className="text-xs font-semibold text-danger">
                  {errors.endDate.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Work days (from provider&apos;s availability)</Label>
            <div className="flex flex-wrap gap-2">
              {DAY_OPTIONS.map((day) => {
                const isProviderAvailable = availableSet.has(day.value);
                const active = workDays.includes(day.value);
                return (
                  <button
                    key={day.value}
                    type="button"
                    disabled={!isProviderAvailable}
                    aria-pressed={active}
                    onClick={() => toggleWorkDay(day.value)}
                    className={cn(
                      "rounded-full border border-border px-3.5 py-2 text-xs font-bold transition-colors",
                      !isProviderAvailable
                        ? "cursor-not-allowed bg-surface text-muted-foreground opacity-40"
                        : active
                        ? "cursor-pointer bg-lime text-ink"
                        : "cursor-pointer bg-white text-ink hover:bg-surface"
                    )}
                  >
                    {day.label}
                  </button>
                );
              })}
            </div>
            {errors.workDays && (
              <p className="text-xs font-semibold text-danger">
                {errors.workDays.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="startTime">
                Start time (from {providerFrom})
              </Label>
              <Input id="startTime" type="time" {...register("startTime")} />
              {errors.startTime && (
                <p className="text-xs font-semibold text-danger">
                  {errors.startTime.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="endTime">End time (until {providerTo})</Label>
              <Input id="endTime" type="time" {...register("endTime")} />
              {errors.endTime && (
                <p className="text-xs font-semibold text-danger">
                  {errors.endTime.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4 border-t border-border pt-5">
            <div className="space-y-2">
              <Label htmlFor="address">
                Full service address (shared only after acceptance)
              </Label>
              <Input
                id="address"
                placeholder="House/Flat no., building name, street"
                {...register("address")}
              />
              {errors.address && (
                <p className="text-xs font-semibold text-danger">
                  {errors.address.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="locality">Locality</Label>
                <Input
                  id="locality"
                  placeholder="Indiranagar"
                  {...register("locality")}
                />
                {errors.locality && (
                  <p className="text-xs font-semibold text-danger">
                    {errors.locality.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="Bengaluru" {...register("city")} />
                {errors.city && (
                  <p className="text-xs font-semibold text-danger">
                    {errors.city.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="message">Message for provider (optional)</Label>
              <span className="text-xs font-bold text-muted-foreground">
                {message.length}/500
              </span>
            </div>
            <textarea
              id="message"
              rows={3}
              maxLength={500}
              placeholder="Share household details, car model, or specific tasks..."
              className="w-full rounded-2xl border border-border bg-white px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taxi"
              {...register("message")}
            />
            {errors.message && (
              <p className="text-xs font-semibold text-danger">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-xs font-bold text-muted-foreground">
              Estimated cost (informational only, no online payment)
            </p>
            <p className="mt-1 font-semibold text-lg font-extrabold text-ink">
              {estimateText}
            </p>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              Listed rate: ₹{rateAmount.toLocaleString("en-IN")}{" "}
              {RATE_UNIT_LABELS[rateUnit]}
            </p>
          </div>

          {serverError && (
            <p
              role="alert"
              className="rounded-2xl border border-border bg-danger px-4 py-3 text-sm font-semibold text-white"
            >
              {serverError}
            </p>
          )}

          <Button type="submit" size="lg" disabled={isPending} className="w-full">
            {isPending ? "Sending request..." : "Send hire request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
