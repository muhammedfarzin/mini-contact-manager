import { z } from "zod";

// Schema for user registration
export const registerSchema = z.object({
  body: z.object(
    {
      name: z
        .string({ error: "Name is required" })
        .min(2, "Name must be at least 2 characters"),
      email: z.email("Not a valid email address"),
      password: z
        .string({ error: "Password is required" })
        .min(6, "Password must be at least 6 characters"),
    },
    { error: "Name, email, and password are required" }
  ),
});

// Schema for user login
export const loginSchema = z.object({
  body: z.object(
    {
      email: z.email("Not a valid email address"),
      password: z.string({ error: "Password is required" }),
    },
    { error: "Email and password are required" }
  ),
});

export type RegisterBody = z.infer<typeof registerSchema>["body"];
export type LoginBody = z.infer<typeof loginSchema>["body"];
