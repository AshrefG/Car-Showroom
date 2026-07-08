import { z } from "zod";

export const testDriveSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name")
    .max(120, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(
      /^\+?[0-9\s]{8,15}$/,
      "Please enter a valid phone number (e.g. +216 20 123 456)",
    ),
  vehicleSlug: z.string().min(1, "Please choose a model"),
  preferredDate: z
    .string()
    .refine((value) => {
      const date = new Date(value);
      return !Number.isNaN(date.getTime()) && date.getTime() > Date.now();
    }, "Please pick a date in the future"),
  message: z.string().max(1000, "Message is too long").optional().or(z.literal("")),
});

export type TestDriveInput = z.infer<typeof testDriveSchema>;
