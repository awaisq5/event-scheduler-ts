
import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1, "Name is required").max(60),
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type User = z.infer<typeof UserSchema>;

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const SignUpSchema = UserSchema.omit({ id: true });

export type SignUpInput = z.infer<typeof SignUpSchema>;