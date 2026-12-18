import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  subject: z.string().trim().min(2, "Please add a subject.").max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(4000, "Message is too long (4000 characters max)."),
  /** Hidden field that people leave empty; bots tend to fill it. */
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
