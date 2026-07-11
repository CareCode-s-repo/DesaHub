"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserBase, CoopBase, initialUsers, initialCoops } from "@/lib/data";

interface AuthContextType {
  user: UserBase | null;
  coop: CoopBase | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserBase | null>(null);
  const [coop, setCoop] = useState<CoopBase | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load auth from localStorage on mount
    const storedUser = localStorage.getItem("desahub_user");
    const storedCoop = localStorage.getItem("desahub_coop");
    if (storedUser && storedCoop) {
      try {
        setUser(JSON.parse(storedUser));
        setCoop(JSON.parse(storedCoop));
      } catch (e) {
        console.error("Failed to parse stored auth", e);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch("https://spiffy-spectator-deceit.ngrok-free.dev/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true"
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.status === "success" && data.user) {
          const apiUser = data.user;
          const apiCoop = apiUser.cooperative;

          const loggedInUser: UserBase = {
            user_no: apiUser.user_no,
            coop_no: apiUser.coop_no,
            status: apiUser.status,
            name: apiUser.name,
            contact: apiUser.contact,
            email: apiUser.email,
          };

          const loggedInCoop: CoopBase = {
            coop_no: apiCoop.coop_no,
            name: apiCoop.name,
            address: apiCoop.address,
            contact: apiCoop.contact,
            email: apiCoop.email,
            lat: parseFloat(apiCoop.latitude),
            lng: parseFloat(apiCoop.longitude),
          };

          setUser(loggedInUser);
          setCoop(loggedInCoop);
          
          localStorage.setItem("desahub_access_token", data.access_token);
          localStorage.setItem("desahub_user", JSON.stringify(loggedInUser));
          localStorage.setItem("desahub_coop", JSON.stringify(loggedInCoop));
          return true;
        }
      }
    } catch (error) {
      console.error("Login API error:", error);
    }
    
    return false;
  };

  const logout = async () => {
    try {
      const token = localStorage.getItem("desahub_access_token") || "";
      if (token) {
        await fetch("https://spiffy-spectator-deceit.ngrok-free.dev/auth/logout", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true"
          }
        });
      }
    } catch (error) {
      console.error("Logout API error:", error);
    }

    setUser(null);
    setCoop(null);
    localStorage.removeItem("desahub_access_token");
    localStorage.removeItem("desahub_user");
    localStorage.removeItem("desahub_coop");
  };

  return (
    <AuthContext.Provider value={{ user, coop, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
