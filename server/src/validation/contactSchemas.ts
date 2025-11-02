import { z } from "zod";

const createContactBodySchema = z.object({
  firstName: z
    .string({ error: "First name is required" })
    .min(1, "First name is required"),
  lastName: z.string().optional(),
  email: z.preprocess(
    (val) => (typeof val === "string" && val.trim() === "" ? undefined : val),
    z.email("Not a valid email").optional()
  ),
  phone: z.string().optional(),
});

export const createContactSchema = z.object(
  {
    body: createContactBodySchema,
  },
  { error: "First name is required" }
);

export const updateContactSchema = z.object({
  body: createContactBodySchema.partial(),
});

export type CreateContactBody = z.infer<typeof createContactBodySchema>;
export type UpdateContactBody = z.infer<typeof updateContactSchema>["body"];
