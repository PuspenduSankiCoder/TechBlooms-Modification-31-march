import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

const USERS_KEY = "techblooms_users_v1";
const SESSION_KEY = "techblooms_session_v1";

export const AuthContext = createContext(null);

const safeParse = (value, fallback) => {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const sessionRaw = window.localStorage.getItem(SESSION_KEY);
    if (!sessionRaw) return;
    const session = safeParse(sessionRaw, null);
    if (session?.email) setUser(session);
  }, []);

  const signup = useCallback(({ name, email, password }) => {
    const users = safeParse(window.localStorage.getItem(USERS_KEY), []);
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, error: "Email already exists." };

    const nextUsers = [...users, { name, email, password }];
    window.localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
    window.localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }));
    setUser({ name, email });
    return { ok: true };
  }, []);

  const login = useCallback(({ email, password }) => {
    const users = safeParse(window.localStorage.getItem(USERS_KEY), []);
    const match = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!match) return { ok: false, error: "Invalid email or password." };

    const session = { name: match.name, email: match.email };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      signup,
      login,
      logout,
    }),
    [user, signup, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

