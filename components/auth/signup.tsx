"use client";

import { useState } from "react";
import SignupForm from "@/components/auth/signup-form";
import SignupVerification from "@/components/auth/signup-verification";

type Step = "signup" | "verification";

export default function SignUp() {
  const [step, setStep] = useState<Step>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return step === "signup" ? (
    <SignupForm
      email={email}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      onSuccess={() => setStep("verification")}
    />
  ) : (
    <SignupVerification email={email} password={password} />
  );
}
