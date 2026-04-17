import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }).trim(),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export const SignupSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }).trim(),
  email: z.string().email({ message: 'Please enter a valid email address.' }).trim(),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters.' })
    .regex(/[A-Z]/, { message: 'Password must contain at least one uppercase letter.' })
    .regex(/[0-9]/, { message: 'Password must contain at least one number.' }),
});

export type LoginFormState = {
  errors?: { email?: string[]; password?: string[] };
  message?: string;
} | undefined;

export type SignupFormState = {
  errors?: { name?: string[]; email?: string[]; password?: string[] };
  message?: string;
} | undefined;

export interface SessionPayload {
  userId: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  expiresAt: Date;
}
