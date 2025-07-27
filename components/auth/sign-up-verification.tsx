"use client";

import z from "zod";
import toast from "react-hot-toast";
import { OtpSchema } from "@/schemas";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";
import { verifyOTPCode } from "@/actions/verification";
import { FormEvent, useEffect, useState } from "react";
import VerificationCountdown from "@/components/auth/verification-countdown";
import { isRedirectError } from "next/dist/client/components/redirect-error";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const SignUpVerification = () => {
  const { email, otpCode, setOtpCode } = useAuthContext();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  useEffect(() => {
    if (!email) {
      router.push("/sign-in");
    }
  }, [email, router]);

  const onSubmit = async (e?: FormEvent) => {
    try {
      e?.preventDefault();
      setError("");
      const validatedCode = OtpSchema.safeParse(otpCode);
      if (!validatedCode.success) {
        setError(z.treeifyError(validatedCode.error).errors[0]);
        return;
      }

      setIsSubmitting(true);
      const { success, error } = await verifyOTPCode({
        email,
        otpCode,
        redirectTo: "/sign-up/password",
      });
      if (!success) {
        if (error.name === "root") {
          toast.error(error.message);
        } else {
          setError(error.message);
        }
      }
    } catch (error) {
      if (!isRedirectError(error)) {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Verify your email"
      subtitle={`Enter the verification code sent to your email ${email}`}
    >
      <form onSubmit={(e) => onSubmit(e)} className="space-y-5 px-6 pb-6">
        <InputOTP
          value={otpCode}
          onChange={(code) => setOtpCode(code)}
          autoFocus
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          disabled={isSubmitting}
          onComplete={() => onSubmit()}
        >
          {[...Array(6)].map((_, index) => (
            <InputOTPGroup key={index}>
              <InputOTPSlot index={index} />
            </InputOTPGroup>
          ))}
        </InputOTP>
        {error && <p className="text-red-500">{error}</p>}

        <VerificationCountdown isSubmitting={isSubmitting} />

        <Button isSubmitting={isSubmitting}>Continue</Button>
      </form>
    </AuthCard>
  );
};

export default SignUpVerification;
