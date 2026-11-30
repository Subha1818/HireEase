import { z } from "zod";

export const LANGUAGE_OPTIONS = [
  "Hindi",
  "English",
  "Kannada",
  "Tamil",
  "Telugu",
  "Marathi",
  "Bengali",
  "Malayalam",
  "Gujarati",
  "Punjabi",
] as const;

export const DAY_OPTIONS = [
  { value: "MON", label: "Mon" },
  { value: "TUE", label: "Tue" },
  { value: "WED", label: "Wed" },
  { value: "THU", label: "Thu" },
  { value: "FRI", label: "Fri" },
  { value: "SAT", label: "Sat" },
  { value: "SUN", label: "Sun" },
] as const;

export const LICENSE_TYPE_OPTIONS = [
  "LMV (Private)",
  "LMV-TR (Commercial)",
  "HMV",
] as const;

export const VEHICLE_TYPE_OPTIONS = [
  "Hatchback",
  "Sedan",
  "SUV",
  "MUV",
  "Luxury",
] as const;

export const TRANSMISSION_OPTIONS = ["Manual", "Automatic"] as const;

export const MAID_SERVICE_OPTIONS = [
  "Cleaning",
  "Cooking",
  "Babysitting",
  "Elder care",
  "Laundry",
] as const;

export const RATE_UNIT_LABELS: Record<"HOUR" | "DAY" | "MONTH", string> = {
  HOUR: "per hour",
  DAY: "per day",
  MONTH: "per month",
};

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

export const providerProfileSchema = z
  .object({
    type: z.enum(["DRIVER", "MAID"], {
      message: "Choose whether you work as a driver or a maid.",
    }),
    headline: z
      .string()
      .trim()
      .min(5, "Headline must be at least 5 characters.")
      .max(80, "Headline must be 80 characters or fewer."),
    bio: z
      .string()
      .trim()
      .min(20, "Bio must be at least 20 characters.")
      .max(600, "Bio must be 600 characters or fewer."),
    experienceYears: z
      .number({ message: "Enter years of experience." })
      .int("Use whole years.")
      .min(0, "Experience cannot be negative.")
      .max(50, "Experience must be 50 years or fewer."),
    languages: z
      .array(z.string().trim().min(1))
      .min(1, "Select at least one language."),
    rateAmount: z
      .number({ message: "Enter your rate in INR." })
      .int("Rate must be a whole number.")
      .min(50, "Rate must be at least ₹50.")
      .max(200000, "Rate seems too high."),
    rateUnit: z.enum(["HOUR", "DAY", "MONTH"]),
    city: z
      .string()
      .trim()
      .min(2, "Enter your city.")
      .max(80, "City name is too long."),
    locality: z
      .string()
      .trim()
      .min(2, "Enter your neighborhood or locality.")
      .max(80, "Locality name is too long."),
    availableDays: z
      .array(z.string())
      .min(1, "Select at least one available day."),
    availableFrom: z
      .string()
      .regex(timeRegex, "Enter a valid start time (HH:mm)."),
    availableTo: z
      .string()
      .regex(timeRegex, "Enter a valid end time (HH:mm)."),
    isAvailable: z.boolean(),
    licenseType: z.string().trim().nullable().optional(),
    vehicleTypes: z.array(z.string()),
    transmission: z.array(z.string()),
    services: z.array(z.string()),
    liveIn: z.boolean().nullable().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.availableFrom >= data.availableTo) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["availableTo"],
        message: "End time must be after start time.",
      });
    }

    if (data.type === "DRIVER") {
      if (!data.licenseType || data.licenseType.trim().length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["licenseType"],
          message: "Select your driving license type.",
        });
      }
      if (data.vehicleTypes.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["vehicleTypes"],
          message: "Select at least one vehicle type.",
        });
      }
      if (data.transmission.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["transmission"],
          message: "Select at least one transmission type.",
        });
      }
    }

    if (data.type === "MAID") {
      if (data.services.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["services"],
          message: "Select at least one service you offer.",
        });
      }
    }
  });

export type ProviderProfileInput = z.infer<typeof providerProfileSchema>;
