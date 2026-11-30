"use client";

import { useState } from "react";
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
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  async function onSubmit(values: ProviderProfileInput) {
    setServerError(null);
    setIsSubmitting(true);
    try {
      const result = isEditing
        ? await updateProviderProfile(values)
        : await createProviderProfile(values);

      if (!result.success) {
        setServerError(result.error);
        return;
      }

      onSaved?.();
      router.refresh();
    } catch {
      setServerError("Could not save profile. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-4 border-b border-border bg-surface pb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold text-ink">Step {step} of 3</p>
            <CardTitle className="mt-1 font-semibold text-2xl font-extrabold sm:text-3xl">
              {isEditing ? "Edit your profile" : "Create your profile"}
            </CardTitle>
          </div>

          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onCancel}
            >
              Back to profile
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
                  "flex items-center gap-2 rounded-2xl border border-border px-3 py-2 text-xs font-bold",
                  isActive
                    ? "bg-lime text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                    : isComplete
                    ? "bg-lime text-ink"
                    : "bg-white text-muted-foreground"
                )}
              >
                <span>0{stepNum}</span>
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
                      "flex items-start justify-between rounded-2xl border border-border p-5 text-left transition-[transform,box-shadow,background-color] cursor-pointer",
                      watchedType === "DRIVER"
                        ? "bg-danger-soft text-danger shadow-[4px_4px_0_0_#1A1A1A]"
                        : "bg-white text-ink hover:bg-surface"
                    )}
                  >
                    <div className="space-y-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-white text-ink">
                        <Car className="h-5 w-5" strokeWidth={2} />
                      </div>
                      <p className="font-semibold text-lg font-bold">Driver</p>
                      <p
                        className={cn(
                          "text-xs font-medium",
                          watchedType === "DRIVER"
                            ? "text-white/95"
                            : "text-muted-foreground"
                        )}
                      >
                        Personal or family driving, daily commutes, errands
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border border-border",
                        watchedType === "DRIVER"
                          ? "bg-ink text-white"
                          : "bg-white text-transparent"
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setValue("type", "MAID", { shouldValidate: true })
                    }
                    aria-pressed={watchedType === "MAID"}
                    className={cn(
                      "flex items-start justify-between rounded-2xl border border-border p-5 text-left transition-[transform,box-shadow,background-color] cursor-pointer",
                      watchedType === "MAID"
                        ? "bg-surface text-ink shadow-[4px_4px_0_0_#1A1A1A]"
                        : "bg-white text-ink hover:bg-surface"
                    )}
                  >
                    <div className="space-y-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-white text-ink">
                        <Home className="h-5 w-5" strokeWidth={2} />
                      </div>
                      <p className="font-semibold text-lg font-bold">Maid</p>
                      <p className="text-xs font-medium text-muted-foreground">
                        Housekeeping, cooking, laundry, elder or child care
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border border-border",
                        watchedType === "MAID"
                          ? "bg-ink text-white"
                          : "bg-white text-transparent"
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  </button>
                </div>
                {errors.type && (
                  <p className="text-xs font-semibold text-danger">
                    {errors.type.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="headline">Headline</Label>
                  <span className="text-xs font-bold text-muted-foreground">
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
                  <p className="text-xs font-semibold text-danger">
                    {errors.headline.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="bio">Short bio</Label>
                  <span className="text-xs font-bold text-muted-foreground">
                    {watchedBio.length}/600
                  </span>
                </div>
                <textarea
                  id="bio"
                  rows={4}
                  maxLength={600}
                  placeholder="Share your work background, routes or household tasks you handle best, and what families appreciate about working with you."
                  className="w-full rounded-2xl border border-border bg-white px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-muted-foreground/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taxi"
                  {...register("bio")}
                />
                {errors.bio && (
                  <p className="text-xs font-semibold text-danger">
                    {errors.bio.message}
                  </p>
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
                    {...register("experienceYears", { valueAsNumber: true })}
                  />
                  {errors.experienceYears && (
                    <p className="text-xs font-semibold text-danger">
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
                            "rounded-full border border-border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                            active
                              ? "bg-lime text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                              : "bg-white text-ink hover:bg-surface"
                          )}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                  {errors.languages && (
                    <p className="text-xs font-semibold text-danger">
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
                    {...register("rateAmount", { valueAsNumber: true })}
                  />
                  {errors.rateAmount && (
                    <p className="text-xs font-semibold text-danger">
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
                          "h-11 rounded-2xl border border-border text-xs font-bold transition-colors cursor-pointer",
                          watchedRateUnit === unit
                            ? "bg-lime text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                            : "bg-white text-ink hover:bg-surface"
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
                    <p className="text-xs font-semibold text-danger">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="locality">Locality / Neighbourhood</Label>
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
                          "rounded-full border border-border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer",
                          active
                            ? "bg-lime text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                            : "bg-white text-ink hover:bg-surface"
                        )}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
                {errors.availableDays && (
                  <p className="text-xs font-semibold text-danger">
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
                    {...register("availableFrom")}
                  />
                  {errors.availableFrom && (
                    <p className="text-xs font-semibold text-danger">
                      {errors.availableFrom.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availableTo">Available until</Label>
                  <Input
                    id="availableTo"
                    type="time"
                    {...register("availableTo")}
                  />
                  {errors.availableTo && (
                    <p className="text-xs font-semibold text-danger">
                      {errors.availableTo.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-ink">
                    Open for new inquiries
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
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
                    "relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border border-border transition-colors",
                    watchedIsAvailable ? "bg-lime" : "bg-white"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-5 w-5 rounded-full border border-border bg-white transition-transform",
                      watchedIsAvailable ? "translate-x-5" : "translate-x-0.5"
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
                              "rounded-2xl border border-border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer",
                              active
                                ? "bg-danger-soft text-danger shadow-[2px_2px_0_0_#1A1A1A]"
                                : "bg-white text-ink hover:bg-surface"
                            )}
                          >
                            {license}
                          </button>
                        );
                      })}
                    </div>
                    {errors.licenseType && (
                      <p className="text-xs font-semibold text-danger">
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
                              "rounded-full border border-border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer",
                              active
                                ? "bg-lime text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                                : "bg-white text-ink hover:bg-surface"
                            )}
                          >
                            {vehicle}
                          </button>
                        );
                      })}
                    </div>
                    {errors.vehicleTypes && (
                      <p className="text-xs font-semibold text-danger">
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
                              "rounded-full border border-border px-4 py-2 text-xs font-bold transition-colors cursor-pointer",
                              active
                                ? "bg-surface text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                                : "bg-white text-ink hover:bg-surface"
                            )}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    {errors.transmission && (
                      <p className="text-xs font-semibold text-danger">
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
                              "rounded-full border border-border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer",
                              active
                                ? "bg-lime text-ink shadow-[2px_2px_0_0_#1A1A1A]"
                                : "bg-white text-ink hover:bg-surface"
                            )}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="text-xs font-semibold text-danger">
                        {errors.services.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-ink">
                        Open to live-in work
                      </p>
                      <p className="text-xs font-medium text-muted-foreground">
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
                        "relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border border-border transition-colors",
                        watchedLiveIn ? "bg-lime" : "bg-white"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-5 w-5 rounded-full border border-border bg-white transition-transform",
                          watchedLiveIn ? "translate-x-5" : "translate-x-0.5"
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
              className="rounded-2xl border border-border bg-danger px-4 py-3 text-sm font-semibold text-white"
            >
              {serverError}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-border pt-6">
            {step > 1 ? (
              <Button
                type="button"
                variant="secondary"
                onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                <span>Back</span>
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button type="button" onClick={goNext}>
                <span>Next</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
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
