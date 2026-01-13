import { createContext, useContext, useEffect, useState } from "react";

import { type User } from "./types";

import {
  findUser,
  getCurrentUser,
  setCurrentUser,
  saveUser,
  clearCurrentUser,
} from "./authStorage";

type AuthContextType = {
  user: User | null;
  signIn: (email: string, password: string) => boolean;
  signUp: (email: string, password: string) => boolean;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const signIn = (email: string, password: string): boolean => {
    const user = findUser(email);
    if (!user) return false;
    if (user.password !== password) return false;
    setCurrentUser(user);
    setUser(user);
    return true;
  };

  const signUp = (email: string, password: string): boolean => {
    const existingUser = findUser(email);
    if (existingUser) return false; // User already exists

    const newUser: User = {
      id: crypto.randomUUID(), // or Date.now().toString()
      email,
      password,
    };

    saveUser(newUser);
    setCurrentUser(newUser);
    setUser(newUser);
    return true;
  };

  const signOut = () => {
    clearCurrentUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, signUp }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
