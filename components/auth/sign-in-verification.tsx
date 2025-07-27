"use client";

import z from "zod";
import toast from "react-hot-toast";
import { OtpSchema } from "@/schemas";
import { useRouter } from "next/navigation";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";
import { verifyOTPCode } from "@/actions/verification";
import { FormEvent, useEffect, useState } from "react";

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
      toast.error("Check your connection and try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard title="Reset password" subtitle="">
      <form onSubmit={(e) => onSubmit(e)}>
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
              <InputOTPSlot index={index} error={error} />
            </InputOTPGroup>
          ))}
        </InputOTP>
        {error && <p className="text-red-500">{error}</p>}

        <button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Checking..." : "Continue"}
        </button>
      </form>
    </AuthCard>
  );
};

export default SignUpVerification;
