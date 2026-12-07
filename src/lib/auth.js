/**
 * Authentication service.
 *
 * - With a Firebase config: uses Firebase Authentication (email + password).
 * - Without one (demo mode): keeps accounts in localStorage so the login
 *   flow can still be demonstrated. Demo mode is NOT secure; it is only a fallback.
 *
 * Every function returns/accepts the same simple user shape: { uid, name, email }.
 */
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseEnabled } from "./firebase";
import { AppError, readStorage, wait, writeStorage } from "./utils";

const USERS_KEY = "btc.users";
const SESSION_KEY = "btc.session";

// Firebase error codes -> translation keys used by the UI.
const ERROR_CODES = {
  "auth/email-already-in-use": "auth.errors.emailInUse",
  "auth/invalid-credential": "auth.errors.invalidCredentials",
  "auth/wrong-password": "auth.errors.invalidCredentials",
  "auth/user-not-found": "auth.errors.invalidCredentials",
  "auth/invalid-email": "validation.email",
  "auth/weak-password": "auth.errors.weakPassword",
  "auth/too-many-requests": "auth.errors.tooManyRequests",
  "auth/network-request-failed": "errors.network",
};

function toAppError(error) {
  if (error instanceof AppError) return error;
  return new AppError(ERROR_CODES[error?.code] || "errors.generic");
}

function toUser(firebaseUser) {
  if (!firebaseUser) return null;
  return {
    uid: firebaseUser.uid,
    name: firebaseUser.displayName || firebaseUser.email.split("@")[0],
    email: firebaseUser.email,
  };
}

/* ---------------- Demo mode helpers ---------------- */

const listeners = new Set();

function notify(user) {
  listeners.forEach((callback) => callback(user));
}

async function hashPassword(password) {
  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(password);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // crypto.subtle only exists on HTTPS/localhost; fall back to a basic hash.
  let hash = 0;
  for (const char of password) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return `h${hash}`;
}

function getDemoSessionUser() {
  const session = readStorage(SESSION_KEY, null);
  if (!session) return null;
  const account = readStorage(USERS_KEY, {})[session.email];
  return account ? { uid: account.uid, name: account.name, email: account.email } : null;
}

/* ---------------- Public API ---------------- */

export async function signUp({ name, email, password }) {
  const cleanEmail = email.trim().toLowerCase();

  if (isFirebaseEnabled) {
    try {
      const { user } = await createUserWithEmailAndPassword(getFirebaseAuth(), cleanEmail, password);
      await updateProfile(user, { displayName: name.trim() });
      const appUser = { ...toUser(user), name: name.trim() };
      return appUser;
    } catch (error) {
      throw toAppError(error);
    }
  }

  await wait(500);
  const users = readStorage(USERS_KEY, {});
  if (users[cleanEmail]) throw new AppError("auth.errors.emailInUse");

  const account = {
    uid: `demo-${Date.now()}`,
    name: name.trim(),
    email: cleanEmail,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  writeStorage(USERS_KEY, { ...users, [cleanEmail]: account });
  writeStorage(SESSION_KEY, { email: cleanEmail });

  const user = { uid: account.uid, name: account.name, email: account.email };
  notify(user);
  return user;
}

export async function signIn({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();

  if (isFirebaseEnabled) {
    try {
      const { user } = await signInWithEmailAndPassword(getFirebaseAuth(), cleanEmail, password);
      return toUser(user);
    } catch (error) {
      throw toAppError(error);
    }
  }

  await wait(500);
  const account = readStorage(USERS_KEY, {})[cleanEmail];
  if (!account || account.passwordHash !== (await hashPassword(password))) {
    throw new AppError("auth.errors.invalidCredentials");
  }
  writeStorage(SESSION_KEY, { email: cleanEmail });

  const user = { uid: account.uid, name: account.name, email: account.email };
  notify(user);
  return user;
}

export async function signOut() {
  if (isFirebaseEnabled) {
    await firebaseSignOut(getFirebaseAuth());
    return;
  }
  window.localStorage.removeItem(SESSION_KEY);
  notify(null);
}

/**
 * Calls `callback(user)` now and whenever the user signs in or out.
 * Returns a function that stops listening.
 */
export function onUserChange(callback) {
  if (isFirebaseEnabled) {
    return onAuthStateChanged(getFirebaseAuth(), (firebaseUser) => callback(toUser(firebaseUser)));
  }

  listeners.add(callback);
  callback(getDemoSessionUser());
  return () => listeners.delete(callback);
}
