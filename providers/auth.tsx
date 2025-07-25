"use client";

import { createContext, useContext, useState } from "react";

interface AuthContextType {
  email: string;
  setEmail: (email: string) => void;
  otpCode: string;
  setOtpCode: (otp: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");

  return (
    <AuthContext.Provider
      value={{
        email,
        setEmail,
        otpCode,
        setOtpCode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}
