"use client";
import { create } from "zustand";

export interface User {
  name: string;
  email: string;
  avatarUrl?: string;
}

interface AuthStore {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  loginWithGoogle: (idToken: string) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  user: null,
  isLoading: false,
  error: null,

  initializeAuth: () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("aura_jwt_token");
      const userStr = localStorage.getItem("aura_user_data");
      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          set({ token, user });
        } catch {
          localStorage.removeItem("aura_jwt_token");
          localStorage.removeItem("aura_user_data");
        }
      }
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Invalid credentials");
      }
      localStorage.setItem("aura_jwt_token", data.token);
      localStorage.setItem("aura_user_data", JSON.stringify(data.user));
      set({ token: data.token, user: data.user, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Email already exists");
      }
      localStorage.setItem("aura_jwt_token", data.token);
      localStorage.setItem("aura_user_data", JSON.stringify(data.user));
      set({ token: data.token, user: data.user, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  loginWithGoogle: async (idToken) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Google authentication failed");
      }
      localStorage.setItem("aura_jwt_token", data.token);
      localStorage.setItem("aura_user_data", JSON.stringify(data.user));
      set({ token: data.token, user: data.user, isLoading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("aura_jwt_token");
    localStorage.removeItem("aura_user_data");
    set({ token: null, user: null, error: null });
  },

  clearError: () => set({ error: null }),
}));
