import { z } from "zod";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

export const bookingRequestSchema = z
  .object({
    engagement: z.enum(["ONE_TIME", "ONGOING"], {
      message: "Choose an engagement type.",
    }),
    startDate: z
      .string()
      .regex(dateRegex, "Choose a valid start date."),
    endDate: z.string().optional().nullable(),
    workDays: z
      .array(z.string().trim().min(1))
      .min(1, "Select at least one work day."),
    startTime: z
      .string()
      .regex(timeRegex, "Enter a valid start time (HH:mm)."),
    endTime: z
      .string()
      .regex(timeRegex, "Enter a valid end time (HH:mm)."),
    address: z
      .string()
      .trim()
      .min(5, "Enter the full service address (at least 5 characters).")
      .max(250, "Address is too long."),
    locality: z
      .string()
      .trim()
      .min(2, "Enter the locality.")
      .max(80, "Locality is too long."),
    city: z
      .string()
      .trim()
      .min(2, "Enter the city.")
      .max(80, "City is too long."),
    message: z
      .string()
      .trim()
      .max(500, "Message must be 500 characters or fewer.")
      .optional(),
  })
  .superRefine((data, ctx) => {
    const todayStr = new Date().toISOString().slice(0, 10);
    if (data.startDate < todayStr) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["startDate"],
        message: "Start date cannot be in the past.",
      });
    }

    const trimmedEnd = data.endDate?.trim() || "";
    if (data.engagement === "ONE_TIME") {
      if (!trimmedEnd || !dateRegex.test(trimmedEnd)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endDate"],
          message: "End date is required for a one-time booking.",
        });
      } else if (trimmedEnd <= data.startDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endDate"],
          message: "End date must be after start date.",
        });
      }
    } else if (trimmedEnd) {
      if (!dateRegex.test(trimmedEnd)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endDate"],
          message: "Enter a valid end date.",
        });
      } else if (trimmedEnd <= data.startDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["endDate"],
          message: "End date must be after start date.",
        });
      }
    }

    if (data.startTime >= data.endTime) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endTime"],
        message: "End time must be after start time.",
      });
    }
  });

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export const bookingTransitionSchema = z.object({
  bookingId: z.string().min(1, "Missing booking ID."),
  toStatus: z.enum(["ACCEPTED", "REJECTED", "CANCELLED", "COMPLETED"]),
  note: z
    .string()
    .trim()
    .max(300, "Note must be 300 characters or fewer.")
    .optional(),
});

export type BookingTransitionInput = z.infer<typeof bookingTransitionSchema>;
