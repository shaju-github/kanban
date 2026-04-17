import bcrypt from 'bcryptjs';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'user';
}

// In-memory store — swap this Map for a DB query to scale up
const store = new Map<string, User>();

function seed() {
  if (store.size > 0) return;
  const seeds = [
    { id: '1', name: 'Admin User', email: 'admin@kanban.com', password: 'Admin@123!', role: 'admin' as const },
    { id: '2', name: 'Jane Doe', email: 'jane@kanban.com', password: 'User@123!', role: 'user' as const },
  ];
  for (const u of seeds) {
    store.set(u.email.toLowerCase(), {
      id: u.id,
      name: u.name,
      email: u.email,
      passwordHash: bcrypt.hashSync(u.password, 10),
      role: u.role,
    });
  }
}

export function findUserByEmail(email: string): User | undefined {
  seed();
  return store.get(email.toLowerCase());
}

export function createUser(name: string, email: string, password: string): User {
  seed();
  const emailKey = email.toLowerCase();
  if (store.has(emailKey)) throw new Error('Email already registered.');
  const user: User = {
    id: crypto.randomUUID(),
    name,
    email: emailKey,
    passwordHash: bcrypt.hashSync(password, 10),
    role: 'user',
  };
  store.set(emailKey, user);
  return user;
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
