import z from "zod";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import toast from "react-hot-toast";
import { OtpSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "@/components/ui/button";
import AuthCard from "@/components/auth/auth-card";
import { verifyOTPCode } from "@/actions/verification";
import VerificationCountdown from "@/components/auth/verification-countdown";

interface Props {
  otpCode: string;
  setOtpCode: (state: string) => void;
  email: string;
  onSuccess: () => void;
}

const ResetPasswordVerification = ({
  otpCode,
  setOtpCode,
  email,
  onSuccess,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onOtpSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    setError("");

    try {
      const result = OtpSchema.safeParse(otpCode);
      if (!result.success) {
        const error = z.treeifyError(result.error);
        setError(error.errors?.[0]);
        return;
      }

      setLoading(true);
      const { success, fieldErrors, error } = await verifyOTPCode(
        email,
        otpCode
      );
      if (success) {
        onSuccess();
      } else if (fieldErrors?.otpCode) {
        setError(fieldErrors.otpCode);
      } else if (error?.message) {
        toast.error(error.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again later");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Type in your email and we'll send you a code to reset the password"
    >
      <form onSubmit={(e) => onOtpSubmit(e)} className="space-y-5 px-6 pb-6">
        <InputOTP
          value={otpCode}
          onChange={(code) => setOtpCode(code)}
          autoFocus
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          disabled={loading}
          onComplete={() => onOtpSubmit()}
        >
          {[...Array(6)].map((_, index) => (
            <InputOTPGroup key={index}>
              <InputOTPSlot index={index} />
            </InputOTPGroup>
          ))}
        </InputOTP>

        {error && (
          <p className="w-full text-center text-sm text-red-600 mt-1">
            {error}
          </p>
        )}

        <VerificationCountdown email={email} loading={loading} />

        <Button loading={loading} disabled={loading} className="w-full">
          Continue
        </Button>
      </form>
    </AuthCard>
  );
};

export default ResetPasswordVerification;
