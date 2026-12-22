import { z } from "zod";

/** What a visitor may send through the contact form. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email is too long"),
  subject: z.string().trim().max(150, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters")
    .max(2000, "Message is too long (2000 characters at most)"),
  /** Hidden field a person leaves empty; bots tend to fill it. */
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
