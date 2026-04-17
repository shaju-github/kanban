'use server';

import { redirect } from 'next/navigation';
import { LoginSchema, SignupSchema, type LoginFormState, type SignupFormState } from '@/lib/definitions';
import { findUserByEmail, createUser, verifyPassword } from '@/lib/users';
import { createSession, deleteSession } from '@/lib/session';

export async function login(state: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const result = LoginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  const { email, password } = result.data;
  const user = findUserByEmail(email);

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { message: 'Invalid email or password.' };
  }

  await createSession({ userId: user.id, name: user.name, email: user.email, role: user.role });
  redirect('/');
}

export async function signup(state: SignupFormState, formData: FormData): Promise<SignupFormState> {
  const result = SignupSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  const { name, email, password } = result.data;

  try {
    const user = createUser(name, email, password);
    await createSession({ userId: user.id, name: user.name, email: user.email, role: user.role });
  } catch (err) {
    return { message: err instanceof Error ? err.message : 'Failed to create account.' };
  }

  redirect('/');
}

export async function logout() {
  await deleteSession();
  redirect('/login');
}
