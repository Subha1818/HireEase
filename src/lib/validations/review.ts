import { z } from "zod";

export const reviewCreateSchema = z.object({
  bookingId: z.string().min(1, "Missing booking ID."),
  rating: z
    .number({ message: "Select a rating between 1 and 5." })
    .int("Rating must be a whole number.")
    .min(1, "Minimum rating is 1 star.")
    .max(5, "Maximum rating is 5 stars."),
  comment: z
    .string()
    .trim()
    .max(500, "Comment must be 500 characters or fewer.")
    .optional(),
});

export const reviewUpdateSchema = z.object({
  reviewId: z.string().min(1, "Missing review ID."),
  rating: z
    .number({ message: "Select a rating between 1 and 5." })
    .int("Rating must be a whole number.")
    .min(1, "Minimum rating is 1 star.")
    .max(5, "Maximum rating is 5 stars."),
  comment: z
    .string()
    .trim()
    .max(500, "Comment must be 500 characters or fewer.")
    .optional(),
});

export const reviewReplySchema = z.object({
  reviewId: z.string().min(1, "Missing review ID."),
  reply: z
    .string()
    .trim()
    .min(2, "Reply must be at least 2 characters.")
    .max(300, "Reply must be 300 characters or fewer."),
});

export type ReviewCreateInput = z.infer<typeof reviewCreateSchema>;
export type ReviewUpdateInput = z.infer<typeof reviewUpdateSchema>;
export type ReviewReplyInput = z.infer<typeof reviewReplySchema>;
