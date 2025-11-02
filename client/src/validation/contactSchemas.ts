import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().optional(),
  email: z.email("Not a valid email").optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^[0-9]*$/, { error: "Invaid phone number" })
    .optional(),
});

export type ContactFormInputs = z.infer<typeof contactSchema>;

export interface IContact {
  _id: string;
  user: string;
  firstName: string;
  lastName?: string;
  email?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}
