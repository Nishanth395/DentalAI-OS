"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import type { User, Role } from "@/types";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { apiRequest } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isInitialized: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<User>;
  register: (role: Role, data: any) => Promise<User>;
  logout: () => Promise<void>;
  onboard: (data: any) => Promise<User>;
  verifyEmail: (code: string) => Promise<User>;
  verifyPhone: (code: string) => Promise<User>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (password: string) => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "dental_ai_os_auth_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [isInitialized, setIsInitialized] = React.useState<boolean>(false);
  const router = useRouter();

  // Load user from localStorage on mount and listen to Supabase Auth state changes
  React.useEffect(() => {
    const initAuth = async () => {
      try {
        if (!isSupabaseConfigured) {
          throw new Error("Supabase unconfigured");
        }
        // Try getting session from Supabase
        const { data: { session } } = await supabase.auth.getSession();
        if (session && session.user) {
          try {
            // Get role from FastAPI backend
            const backendUser = await apiRequest(`/users/${session.user.id}`);
            const loggedUser: User = {
              id: session.user.id,
              name: backendUser.name || session.user.user_metadata?.name || "Clinic User",
              email: session.user.email || "",
              role: backendUser.role as Role,
              avatar: null,
              isOnboarded: true,
              isEmailVerified: session.user.email_confirmed_at ? true : false,
              isPhoneVerified: true,
            };
            setUser(loggedUser);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
          } catch (backendErr) {
            // Backend offline fallback, read from localstorage
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
              setUser(JSON.parse(stored));
            }
          }
        } else {
          // If no supabase session, fallback to local storage mock user session
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) {
            setUser(JSON.parse(stored));
          }
        }
      } catch (e) {
        console.info("Supabase config not ready or offline. Falling back to local storage auth.");
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
        }
      } finally {
        setLoading(false);
        setIsInitialized(true);
      }
    };

    initAuth();

    // Subscribe to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT") {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const saveUser = (updatedUser: User | null) => {
    setUser(updatedUser);
    if (updatedUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const login = async (email: string, password: string, rememberMe = false): Promise<User> => {
    setLoading(true);
    try {
      if (!isSupabaseConfigured) {
        throw new Error("Supabase is unconfigured.");
      }
      // 1. Authenticate with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      if (!data.user) throw new Error("Authentication failed");

      // 2. Fetch User role from FastAPI
      let role: Role = "Patient";
      let name = "Clinic Patient";
      try {
        const backendUser = await apiRequest(`/users/${data.user.id}`);
        role = backendUser.role as Role;
        name = backendUser.name || name;
      } catch (e) {
        // Fallback roles for demo matching email patterns
        if (email.startsWith("patient")) role = "Patient";
        else if (email.startsWith("reception")) role = "Receptionist";
        else if (email.startsWith("admin")) role = "Admin";
        else role = "Doctor";
      }

      const loggedUser: User = {
        id: data.user.id,
        name: name,
        email: email,
        role: role,
        avatar: null,
        isOnboarded: true,
        isEmailVerified: true,
        isPhoneVerified: true,
      };

      saveUser(loggedUser);
      setLoading(false);
      return loggedUser;
    } catch (supabaseErr: any) {
      console.warn("Supabase auth failed or unconfigured, falling back to local simulation.", supabaseErr.message);

      // Local simulation fallback
      await new Promise((resolve) => setTimeout(resolve, 800));
      let mockRole: Role = "Doctor";
      let name = "Dr. Ananya Sharma";

      if (email.startsWith("patient")) {
        mockRole = "Patient";
        name = "Rahul Mehta";
      } else if (email.startsWith("reception")) {
        mockRole = "Receptionist";
        name = "Sujata Rao";
      } else if (email.startsWith("admin")) {
        mockRole = "Admin";
        name = "Clinic Administrator";
      }

      const mockUser: User = {
        id: email.startsWith("patient") ? "pat-rv12" : "mock-user-id",
        name,
        email,
        role: mockRole,
        avatar: null,
        isOnboarded: email.includes("new") ? false : true,
        isEmailVerified: email.includes("unverified") ? false : true,
        isPhoneVerified: email.includes("unverified") ? false : true,
      };

      saveUser(mockUser);
      setLoading(false);
      return mockUser;
    }
  };

  const register = async (role: Role, data: any): Promise<User> => {
    setLoading(true);
    const fullName = `${data.firstName || ""} ${data.lastName || ""}`.trim() || "New User";
    
    try {
      if (!isSupabaseConfigured) {
        throw new Error("Supabase is unconfigured.");
      }
      // 1. Sign Up in Supabase
      const { data: signUpData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: { name: fullName }
        }
      });
      if (error) throw error;

      if (!signUpData.user) throw new Error("SignUp failed");

      // 2. Post User role in PostgreSQL via FastAPI
      const userId = signUpData.user.id;
      try {
        await apiRequest("/users", {
          method: "POST",
          body: JSON.stringify({
            id: userId,
            email: data.email,
            role: role,
            name: fullName
          })
        });
      } catch (backendErr) {
        console.error("Failed to seed PostgreSQL user profile.", backendErr);
      }

      const newUser: User = {
        id: userId,
        name: fullName,
        email: data.email,
        role: role,
        avatar: null,
        isOnboarded: false,
        isEmailVerified: false,
        isPhoneVerified: false,
      };

      saveUser(newUser);
      setLoading(false);
      return newUser;
    } catch (supabaseErr: any) {
      console.warn("Supabase auth failed or unconfigured, falling back to local simulation.", supabaseErr.message);

      // Local simulation fallback
      await new Promise((resolve) => setTimeout(resolve, 800));
      const newUser: User = {
        id: `user-${Math.random().toString(36).substr(2, 9)}`,
        name: fullName,
        email: data.email,
        role: role,
        avatar: null,
        isOnboarded: false,
        isEmailVerified: false,
        isPhoneVerified: false,
      };

      saveUser(newUser);
      setLoading(false);
      return newUser;
    }
  };

  const logout = async (): Promise<void> => {
    setLoading(true);
    try {
      await supabase.auth.signOut();
    } catch (e) {}
    saveUser(null);
    setLoading(false);
    router.push("/login");
  };

  const onboard = async (data: any): Promise<User> => {
    if (!user) throw new Error("No active user session");
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const updated: User = {
      ...user,
      isOnboarded: true,
      avatar: data.avatar || user.avatar,
    };

    saveUser(updated);
    setLoading(false);
    return updated;
  };

  const verifyEmail = async (code: string): Promise<User> => {
    if (!user) throw new Error("No active user session");
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const updated: User = {
      ...user,
      isEmailVerified: true,
    };

    saveUser(updated);
    setLoading(false);
    return updated;
  };

  const verifyPhone = async (code: string): Promise<User> => {
    if (!user) throw new Error("No active user session");
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const updated: User = {
      ...user,
      isPhoneVerified: true,
    };

    saveUser(updated);
    setLoading(false);
    return updated;
  };

  const forgotPassword = async (email: string): Promise<void> => {
    try {
      await supabase.auth.resetPasswordForEmail(email);
    } catch (e) {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  };

  const resetPassword = async (password: string): Promise<void> => {
    try {
      await supabase.auth.updateUser({ password });
    } catch (e) {}
    await new Promise((resolve) => setTimeout(resolve, 800));
  };

  const value = {
    user,
    loading,
    isInitialized,
    login,
    register,
    logout,
    onboard,
    verifyEmail,
    verifyPhone,
    forgotPassword,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
