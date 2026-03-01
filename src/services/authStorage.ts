import { UserSchema, type User } from "../schema/auth";

const USERS_KEY = "es_users";
const SESSION_KEY = "es_session_userId";

function safeParseJSON(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getUsers(): User[] {
  const parsed = safeParseJSON(localStorage.getItem(USERS_KEY));
  if (!parsed) return [];

  // validate array of users safely
  const result = (Array.isArray(parsed) ? parsed : []).flatMap((u) => {
    const r = UserSchema.safeParse(u);
    return r.success ? [r.data] : [];
  });

  return result;
}

export function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signUp(user: Omit<User, "id">): { ok: true } | { ok: false; message: string } {
  const users = getUsers();
  const exists = users.some((u) => u.email.toLowerCase() === user.email.toLowerCase());
  if (exists) return { ok: false, message: "Email already registered." };

  const newUser: User = { ...user, id: crypto.randomUUID() };
  saveUsers([newUser, ...users]);
  localStorage.setItem(SESSION_KEY, newUser.id);
  return { ok: true };
}

export function login(email: string, password: string): { ok: true } | { ok: false; message: string } {
  const users = getUsers();
  const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!found) return { ok: false, message: "No account found with that email." };
  if (found.password !== password) return { ok: false, message: "Wrong password." };

  localStorage.setItem(SESSION_KEY, found.id);
  return { ok: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSessionUser(): User | null {
  const userId = localStorage.getItem(SESSION_KEY);
  if (!userId) return null;
  return getUsers().find((u) => u.id === userId) ?? null;
}

export function isLoggedIn(): boolean {
  return getSessionUser() !== null;
}