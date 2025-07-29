"use client";

import SetNewPassword from "@/components/auth/set-new-password";
import ForgotPasswordEmail from "@/components/auth/forgot-password-email";
import ResetPasswordVerification from "@/components/auth/forgot-password-verification";
import { useState } from "react";

type Step = "email" | "verification" | "set-new";

const ForgotPassword = () => {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");

  return (
    <>
      {step === "email" && (
        <ForgotPasswordEmail
          email={email}
          setEmail={setEmail}
          onSuccess={() => setStep("verification")}
        />
      )}

      {step === "verification" && (
        <ResetPasswordVerification
          email={email}
          setOtpCode={setOtpCode}
          otpCode={otpCode}
          onSuccess={() => setStep("set-new")}
        />
      )}

      {step === "set-new" && <SetNewPassword email={email} otpCode={otpCode} />}
    </>
  );
};

export default ForgotPassword;
