import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name")
    .max(120, "Name is too long"),
  email: z.string().email("Please enter a valid email address"),
  subject: z
    .string()
    .min(3, "Please add a short subject")
    .max(160, "Subject is too long"),
  message: z
    .string()
    .min(10, "Tell us a little more (10 characters minimum)")
    .max(2000, "Message is too long"),
});

export type ContactInput = z.infer<typeof contactSchema>;
