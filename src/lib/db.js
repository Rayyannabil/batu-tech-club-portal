/**
 * Data service for form submissions.
 *
 * - With a Firebase config: documents are stored in Cloud Firestore.
 * - Without one (demo mode): they are stored in localStorage.
 *
 * Collections:
 *   registrations  - event registrations (one per email per event)
 *   messages       - contact form messages
 *   subscribers    - newsletter emails
 */
import { collection, deleteDoc, doc, getDocs, query, serverTimestamp, setDoc, addDoc, where } from "firebase/firestore";
import { getDb, isFirebaseEnabled } from "./firebase";
import { AppError, makeReference, readStorage, wait, writeStorage } from "./utils";

const LOCAL_KEYS = {
  registrations: "btc.registrations",
  messages: "btc.messages",
  subscribers: "btc.subscribers",
};

/** Firestore document IDs can't contain "/", so build a safe key from the email. */
function emailKey(email) {
  return email
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_");
}

function toAppError(error) {
  if (error instanceof AppError) return error;
  if (error?.code === "unavailable") return new AppError("errors.network");
  return new AppError("errors.generic");
}

/* ---------------- Event registrations ---------------- */

/**
 * Saves a registration and returns it (including its reference code).
 * Throws AppError("register.errors.duplicate") if this email already registered for the event.
 */
export async function createRegistration(data, user) {
  const registration = {
    ...data,
    email: data.email.trim().toLowerCase(),
    uid: user?.uid ?? null,
    reference: makeReference(),
    status: "confirmed",
  };
  const id = `${registration.eventId}__${emailKey(registration.email)}`;

  if (isFirebaseEnabled) {
    // Signed-in users can read their own registrations, so check for duplicates first.
    if (user) {
      const existing = await listUserRegistrations(user);
      if (existing.some((r) => r.eventId === registration.eventId)) {
        throw new AppError("register.errors.duplicate");
      }
    }
    try {
      // The security rules only allow *creating* this document, never overwriting it,
      // so a second registration with the same email is rejected.
      await setDoc(doc(getDb(), "registrations", id), { ...registration, createdAt: serverTimestamp() });
      return { id, ...registration, createdAt: new Date().toISOString() };
    } catch (error) {
      if (error?.code === "permission-denied") throw new AppError("register.errors.duplicate");
      throw toAppError(error);
    }
  }

  await wait(700);
  const all = readStorage(LOCAL_KEYS.registrations, []);
  if (all.some((r) => r.id === id)) throw new AppError("register.errors.duplicate");

  const saved = { id, ...registration, createdAt: new Date().toISOString() };
  writeStorage(LOCAL_KEYS.registrations, [saved, ...all]);
  return saved;
}

/** All registrations that belong to the signed-in user, newest first. */
export async function listUserRegistrations(user) {
  if (!user) return [];

  if (isFirebaseEnabled) {
    try {
      const q = query(collection(getDb(), "registrations"), where("uid", "==", user.uid));
      const snapshot = await getDocs(q);
      return snapshot.docs
        .map((d) => {
          const value = d.data();
          return { id: d.id, ...value, createdAt: value.createdAt?.toDate?.().toISOString() ?? null };
        })
        .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
    } catch (error) {
      throw toAppError(error);
    }
  }

  return readStorage(LOCAL_KEYS.registrations, []).filter((r) => r.uid === user.uid || r.email === user.email);
}

export async function cancelRegistration(id) {
  if (isFirebaseEnabled) {
    try {
      await deleteDoc(doc(getDb(), "registrations", id));
      return;
    } catch (error) {
      throw toAppError(error);
    }
  }

  await wait(300);
  const all = readStorage(LOCAL_KEYS.registrations, []);
  writeStorage(
    LOCAL_KEYS.registrations,
    all.filter((r) => r.id !== id),
  );
}

/* ---------------- Contact messages ---------------- */

export async function sendMessage(data) {
  const message = { ...data, email: data.email.trim().toLowerCase() };

  if (isFirebaseEnabled) {
    try {
      await addDoc(collection(getDb(), "messages"), { ...message, createdAt: serverTimestamp() });
      return;
    } catch (error) {
      throw toAppError(error);
    }
  }

  await wait(600);
  const all = readStorage(LOCAL_KEYS.messages, []);
  writeStorage(LOCAL_KEYS.messages, [{ ...message, createdAt: new Date().toISOString() }, ...all]);
}

/* ---------------- Newsletter ---------------- */

export async function subscribe(email) {
  const clean = email.trim().toLowerCase();

  if (isFirebaseEnabled) {
    try {
      await setDoc(doc(getDb(), "subscribers", emailKey(clean)), { email: clean, createdAt: serverTimestamp() });
      return;
    } catch (error) {
      // Rules block overwriting, which means the email is already subscribed.
      if (error?.code === "permission-denied") return;
      throw toAppError(error);
    }
  }

  await wait(400);
  const all = readStorage(LOCAL_KEYS.subscribers, []);
  if (!all.includes(clean)) writeStorage(LOCAL_KEYS.subscribers, [...all, clean]);
}
