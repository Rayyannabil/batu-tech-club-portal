"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import * as authService from "@/lib/auth";

const AuthContext = createContext(null);

/** Makes the signed-in user available to every page through useAuth(). */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // Remembers that the user pressed "Sign out", so protected pages send them
  // home instead of to the login page.
  const signedOutByUser = useRef(false);

  useEffect(() => {
    const unsubscribe = authService.onUserChange((nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      async signIn(credentials) {
        signedOutByUser.current = false;
        const signedIn = await authService.signIn(credentials);
        setUser(signedIn);
        return signedIn;
      },
      async signUp(details) {
        signedOutByUser.current = false;
        const created = await authService.signUp(details);
        setUser(created);
        return created;
      },
      signedOutByUser,
      async signOut() {
        signedOutByUser.current = true;
        await authService.signOut();
        setUser(null);
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
