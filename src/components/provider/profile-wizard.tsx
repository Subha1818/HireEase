"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ProviderProfile } from "@prisma/client";
import { ArrowLeft, ArrowRight, Car, Check, Home } from "lucide-react";
import {
  createProviderProfile,
  updateProviderProfile,
} from "@/actions/provider-profile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  DAY_OPTIONS,
  LANGUAGE_OPTIONS,
  LICENSE_TYPE_OPTIONS,
  MAID_SERVICE_OPTIONS,
  TRANSMISSION_OPTIONS,
  VEHICLE_TYPE_OPTIONS,
  providerProfileSchema,
  type ProviderProfileInput,
} from "@/lib/validations/provider-profile";

interface ProfileWizardProps {
  existingProfile: ProviderProfile | null;
  defaultCity?: string | null;
  onCancel?: () => void;
  onSaved?: () => void;
}

const STEP_LABELS = ["Basics", "Rates & schedule", "Service details"] as const;

export function ProfileWizard({
  existingProfile,
  defaultCity,
  onCancel,
  onSaved,
}: ProfileWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isEditing = Boolean(existingProfile);

  const form = useForm<ProviderProfileInput>({
    resolver: zodResolver(providerProfileSchema),
    mode: "onTouched",
    defaultValues: existingProfile
      ? {
          type: existingProfile.type,
          headline: existingProfile.headline,
          bio: existingProfile.bio,
          experienceYears: existingProfile.experienceYears,
          languages: existingProfile.languages,
          rateAmount: existingProfile.rateAmount,
          rateUnit: existingProfile.rateUnit,
          city: existingProfile.city,
          locality: existingProfile.locality,
          availableDays: existingProfile.availableDays,
          availableFrom: existingProfile.availableFrom,
          availableTo: existingProfile.availableTo,
          isAvailable: existingProfile.isAvailable,
          licenseType: existingProfile.licenseType ?? "",
          vehicleTypes: existingProfile.vehicleTypes,
          transmission: existingProfile.transmission,
          services: existingProfile.services,
          liveIn: existingProfile.liveIn ?? false,
        }
      : {
          type: "DRIVER",
          headline: "",
          bio: "",
          experienceYears: 2,
          languages: ["Hindi", "English"],
          rateAmount: 18000,
          rateUnit: "MONTH",
          city: defaultCity ?? "",
          locality: "",
          availableDays: ["MON", "TUE", "WED", "THU", "FRI", "SAT"],
          availableFrom: "08:00",
          availableTo: "19:00",
          isAvailable: true,
          licenseType: "LMV (Private)",
          vehicleTypes: ["Hatchback", "Sedan"],
          transmission: ["Manual"],
          services: [],
          liveIn: false,
        },
  });

  const {
    register,
    control,
    setValue,
    trigger,
    handleSubmit,
    formState: { errors },
  } = form;

  const watchedType = useWatch({ control, name: "type" });
  const watchedHeadline = useWatch({ control, name: "headline" }) ?? "";
  const watchedBio = useWatch({ control, name: "bio" }) ?? "";
  const watchedLanguages = useWatch({ control, name: "languages" }) ?? [];
  const watchedRateUnit = useWatch({ control, name: "rateUnit" });
  const watchedDays = useWatch({ control, name: "availableDays" }) ?? [];
  const watchedIsAvailable = useWatch({ control, name: "isAvailable" });
  const watchedLicenseType = useWatch({ control, name: "licenseType" });
  const watchedVehicleTypes = useWatch({ control, name: "vehicleTypes" }) ?? [];
  const watchedTransmission = useWatch({ control, name: "transmission" }) ?? [];
  const watchedServices = useWatch({ control, name: "services" }) ?? [];
  const watchedLiveIn = Boolean(useWatch({ control, name: "liveIn" }));

  function toggleArrayValue(
    field:
      | "languages"
      | "availableDays"
      | "vehicleTypes"
      | "transmission"
      | "services",
    current: string[],
    item: string
  ) {
    const next = current.includes(item)
      ? current.filter((v) => v !== item)
      : [...current, item];
    setValue(field, next, { shouldValidate: true, shouldDirty: true });
  }

  async function goNext() {
    setServerError(null);
    if (step === 1) {
      const ok = await trigger([
        "type",
        "headline",
        "bio",
        "experienceYears",
        "languages",
      ]);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await trigger([
        "rateAmount",
        "rateUnit",
        "city",
        "locality",
        "availableDays",
        "availableFrom",
        "availableTo",
        "isAvailable",
      ]);
      if (ok) setStep(3);
    }
  }

  function onSubmit(values: ProviderProfileInput) {
    setServerError(null);
    startTransition(async () => {
      const result = isEditing
        ? await updateProviderProfile(values)
        : await createProviderProfile(values);

      if (!result.success) {
        setServerError(result.error);
        return;
      }

      router.refresh();
      onSaved?.();
    });
  }

  return (
    <Card className="overflow-hidden">
      <div className="grid h-1.5 w-full grid-cols-3">
        <div className="bg-primary" />
        <div className={step >= 2 ? "bg-secondary" : "bg-surface-muted"} />
        <div className={step === 3 ? "bg-teal" : "bg-surface-muted"} />
      </div>

      <CardHeader className="gap-4 border-b border-border pb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-foreground-muted tabular-nums">
              Step {step} of 3
            </p>
            <CardTitle className="mt-1 text-2xl font-semibold">
              {isEditing ? "Edit your profile" : "Create your profile"}
            </CardTitle>
          </div>

          {onCancel && (
            <Button type="button" variant="outline" size="sm" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = (idx + 1) as 1 | 2 | 3;
            const isActive = step === stepNum;
            const isComplete = step > stepNum;
            return (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium",
                  isActive
                    ? "border-primary bg-primary/[0.06] text-primary"
                    : isComplete
                    ? "border-teal/40 bg-teal-soft text-[#0D7C70]"
                    : "border-border bg-background text-foreground-muted"
                )}
              >
                <span className="font-mono tabular-nums">0{stepNum}</span>
                <span className="truncate">{label}</span>
              </div>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <Label>What service do you offer</Label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setValue("type", "DRIVER", { shouldValidate: true })
                    }
                    aria-pressed={watchedType === "DRIVER"}
                    className={cn(
                      "flex items-start justify-between rounded-2xl border p-5 text-left transition-colors cursor-pointer",
                      watchedType === "DRIVER"
                        ? "border-secondary bg-secondary-soft/60"
                        : "border-border bg-surface hover:bg-surface-muted/50"
                    )}
                  >
                    <div className="space-y-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-soft text-[#C94426]">
                        <Car className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <p className="text-base font-semibold text-foreground">
                        Driver
                      </p>
                      <p className="text-xs text-foreground-secondary">
                        Personal or family driving, daily commutes, errands
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border",
                        watchedType === "DRIVER"
                          ? "border-secondary bg-secondary text-secondary-foreground"
                          : "border-border bg-surface text-transparent"
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setValue("type", "MAID", { shouldValidate: true })
                    }
                    aria-pressed={watchedType === "MAID"}
                    className={cn(
                      "flex items-start justify-between rounded-2xl border p-5 text-left transition-colors cursor-pointer",
                      watchedType === "MAID"
                        ? "border-teal bg-teal-soft/70"
                        : "border-border bg-surface hover:bg-surface-muted/50"
                    )}
                  >
                    <div className="space-y-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-[#0D7C70]">
                        <Home className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <p className="text-base font-semibold text-foreground">
                        Maid
                      </p>
                      <p className="text-xs text-foreground-secondary">
                        Housekeeping, cooking, laundry, elder or child care
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border",
                        watchedType === "MAID"
                          ? "border-teal bg-teal text-white"
                          : "border-border bg-surface text-transparent"
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                  </button>
                </div>
                {errors.type && (
                  <p className="text-xs text-[#A9341B]">{errors.type.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="headline">Headline</Label>
                  <span className="font-mono text-xs text-foreground-muted tabular-nums">
                    {watchedHeadline.length}/80
                  </span>
                </div>
                <Input
                  id="headline"
                  maxLength={80}
                  placeholder={
                    watchedType === "DRIVER"
                      ? "Calm, punctual family driver with 7 years in South Bengaluru"
                      : "Experienced cook and housekeeper for morning shifts"
                  }
                  {...register("headline")}
                />
                {errors.headline && (
                  <p className="text-xs text-[#A9341B]">
                    {errors.headline.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="bio">Short bio</Label>
                  <span className="font-mono text-xs text-foreground-muted tabular-nums">
                    {watchedBio.length}/600
                  </span>
                </div>
                <textarea
                  id="bio"
                  rows={4}
                  maxLength={600}
                  placeholder="Share your work background, routes or household tasks you handle best, and what families appreciate about working with you."
                  className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:border-primary"
                  {...register("bio")}
                />
                {errors.bio && (
                  <p className="text-xs text-[#A9341B]">{errors.bio.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="experienceYears">Years of experience</Label>
                  <Input
                    id="experienceYears"
                    type="number"
                    min={0}
                    max={50}
                    className="tabular-nums"
                    {...register("experienceYears", { valueAsNumber: true })}
                  />
                  {errors.experienceYears && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.experienceYears.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label>Languages spoken</Label>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGE_OPTIONS.map((lang) => {
                      const active = watchedLanguages.includes(lang);
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() =>
                            toggleArrayValue("languages", watchedLanguages, lang)
                          }
                          aria-pressed={active}
                          className={cn(
                            "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                          )}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                  {errors.languages && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.languages.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="rateAmount">Expected rate (INR)</Label>
                  <Input
                    id="rateAmount"
                    type="number"
                    min={50}
                    step={50}
                    className="tabular-nums"
                    {...register("rateAmount", { valueAsNumber: true })}
                  />
                  {errors.rateAmount && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.rateAmount.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Billing unit</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["HOUR", "DAY", "MONTH"] as const).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() =>
                          setValue("rateUnit", unit, { shouldValidate: true })
                        }
                        aria-pressed={watchedRateUnit === unit}
                        className={cn(
                          "h-11 rounded-xl border text-xs font-medium transition-colors cursor-pointer",
                          watchedRateUnit === unit
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                        )}
                      >
                        {unit === "HOUR"
                          ? "Per hour"
                          : unit === "DAY"
                          ? "Per day"
                          : "Per month"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="Bengaluru"
                    {...register("city")}
                  />
                  {errors.city && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="locality">Locality / Neighborhood</Label>
                  <Input
                    id="locality"
                    placeholder="Indiranagar"
                    {...register("locality")}
                  />
                  {errors.locality && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.locality.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Available days</Label>
                <div className="flex flex-wrap gap-2">
                  {DAY_OPTIONS.map((day) => {
                    const active = watchedDays.includes(day.value);
                    return (
                      <button
                        key={day.value}
                        type="button"
                        onClick={() =>
                          toggleArrayValue(
                            "availableDays",
                            watchedDays,
                            day.value
                          )
                        }
                        aria-pressed={active}
                        className={cn(
                          "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                        )}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
                {errors.availableDays && (
                  <p className="text-xs text-[#A9341B]">
                    {errors.availableDays.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="availableFrom">Available from</Label>
                  <Input
                    id="availableFrom"
                    type="time"
                    className="tabular-nums"
                    {...register("availableFrom")}
                  />
                  {errors.availableFrom && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.availableFrom.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availableTo">Available until</Label>
                  <Input
                    id="availableTo"
                    type="time"
                    className="tabular-nums"
                    {...register("availableTo")}
                  />
                  {errors.availableTo && (
                    <p className="text-xs text-[#A9341B]">
                      {errors.availableTo.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border bg-background p-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    Open for new inquiries
                  </p>
                  <p className="text-xs text-foreground-muted">
                    Turn this off whenever you are fully booked.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={watchedIsAvailable}
                  onClick={() =>
                    setValue("isAvailable", !watchedIsAvailable, {
                      shouldValidate: true,
                    })
                  }
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors",
                    watchedIsAvailable ? "bg-teal" : "bg-foreground-muted/30"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                      watchedIsAvailable ? "translate-x-5.5" : "translate-x-0.5"
                    )}
                  />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              {watchedType === "DRIVER" ? (
                <>
                  <div className="space-y-2">
                    <Label>Driving license type</Label>
                    <div className="flex flex-wrap gap-2">
                      {LICENSE_TYPE_OPTIONS.map((license) => {
                        const active = watchedLicenseType === license;
                        return (
                          <button
                            key={license}
                            type="button"
                            onClick={() =>
                              setValue("licenseType", license, {
                                shouldValidate: true,
                              })
                            }
                            aria-pressed={active}
                            className={cn(
                              "rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                              active
                                ? "border-secondary bg-secondary text-secondary-foreground"
                                : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                            )}
                          >
                            {license}
                          </button>
                        );
                      })}
                    </div>
                    {errors.licenseType && (
                      <p className="text-xs text-[#A9341B]">
                        {errors.licenseType.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Vehicle types you drive</Label>
                    <div className="flex flex-wrap gap-2">
                      {VEHICLE_TYPE_OPTIONS.map((vehicle) => {
                        const active = watchedVehicleTypes.includes(vehicle);
                        return (
                          <button
                            key={vehicle}
                            type="button"
                            onClick={() =>
                              toggleArrayValue(
                                "vehicleTypes",
                                watchedVehicleTypes,
                                vehicle
                              )
                            }
                            aria-pressed={active}
                            className={cn(
                              "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                              active
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                            )}
                          >
                            {vehicle}
                          </button>
                        );
                      })}
                    </div>
                    {errors.vehicleTypes && (
                      <p className="text-xs text-[#A9341B]">
                        {errors.vehicleTypes.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Transmission</Label>
                    <div className="flex flex-wrap gap-2">
                      {TRANSMISSION_OPTIONS.map((t) => {
                        const active = watchedTransmission.includes(t);
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() =>
                              toggleArrayValue(
                                "transmission",
                                watchedTransmission,
                                t
                              )
                            }
                            aria-pressed={active}
                            className={cn(
                              "rounded-lg border px-4 py-2 text-xs font-medium transition-colors cursor-pointer",
                              active
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                            )}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    {errors.transmission && (
                      <p className="text-xs text-[#A9341B]">
                        {errors.transmission.message}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label>Services you offer</Label>
                    <div className="flex flex-wrap gap-2">
                      {MAID_SERVICE_OPTIONS.map((service) => {
                        const active = watchedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() =>
                              toggleArrayValue(
                                "services",
                                watchedServices,
                                service
                              )
                            }
                            aria-pressed={active}
                            className={cn(
                              "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                              active
                                ? "border-teal bg-teal text-white"
                                : "border-border bg-surface text-foreground-secondary hover:bg-surface-muted"
                            )}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="text-xs text-[#A9341B]">
                        {errors.services.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-border bg-background p-4">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium text-foreground">
                        Open to live-in work
                      </p>
                      <p className="text-xs text-foreground-muted">
                        Enable this if you can stay full-time at the employer&apos;s
                        home.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={watchedLiveIn}
                      onClick={() =>
                        setValue("liveIn", !watchedLiveIn, {
                          shouldValidate: true,
                        })
                      }
                      className={cn(
                        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors",
                        watchedLiveIn ? "bg-teal" : "bg-foreground-muted/30"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                          watchedLiveIn ? "translate-x-5.5" : "translate-x-0.5"
                        )}
                      />
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {serverError && (
            <p
              role="alert"
              className="rounded-xl border border-secondary/30 bg-secondary-soft px-4 py-3 text-sm text-[#A9341B]"
            >
              {serverError}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-border pt-6">
            {step > 1 ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                <span>Back</span>
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button type="button" onClick={goNext}>
                <span>Next</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            ) : (
              <Button type="submit" disabled={isPending}>
                {isPending
                  ? "Saving profile..."
                  : isEditing
                  ? "Save changes"
                  : "Publish profile"}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
