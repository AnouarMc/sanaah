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
import { isRedirectError } from "next/dist/client/components/redirect-error";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import VerificationCountdown from "./verification-countdown";

const ResetPasswordVerification = () => {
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
        redirectTo: "/sign-in/password-reset",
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
      title="Reset password"
      subtitle={`First, enter the code sent to your email address ${email}`}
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
        {error && (
          <p className="text-[0.8rem] font-medium text-red-500 text-center">
            {error}
          </p>
        )}

        <VerificationCountdown isSubmitting={isSubmitting} />

        <Button isSubmitting={isSubmitting}>Continue</Button>
      </form>
    </AuthCard>
  );
};

export default ResetPasswordVerification;
