import z from "zod";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useCart } from "@/hooks";
import toast from "react-hot-toast";
import getStripe from "@/lib/stripe";
import { OtpSchema } from "@/schemas";
import { signup } from "@/actions/user";
import { FormEvent, useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "@/components/ui/button";
import AuthCard from "@/components/auth/auth-card";
import { createCheckoutSession } from "@/actions/checkout";
import { useRouter, useSearchParams } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import VerificationCountdown from "@/components/auth/verification-countdown";

interface Props {
  email: string;
  password: string;
}

const SignupVerification = ({ email, password }: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [{ items: cart, delivery }] = useCart();

  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onOtpSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    setError("");

    try {
      const result = OtpSchema.safeParse(otpCode);
      if (!result.success) {
        const formattedErrors = z.treeifyError(result.error);
        setError(formattedErrors.errors[0]);
        return;
      }

      setLoading(true);
      const { success, fieldErrors, error } = await signup({
        email,
        password,
        otpCode,
      });
      if (success) {
        const redirectToCheckout = searchParams.get("redirect") === "checkout";
        if (redirectToCheckout) {
          const { success, sessionId, error } = await createCheckoutSession({
            cart: cart.map(({ id, quantity }) => ({ id, quantity })),
            delivery,
          });
          if (!success) {
            toast.error(error.message);
          } else {
            const stripe = await getStripe();
            const { error } = await stripe!.redirectToCheckout({ sessionId });
            if (error) {
              throw error;
            }
          }
        } else {
          router.push("/");
        }
      }
      if (!success) {
        if (fieldErrors?.otpCode) {
          setError(fieldErrors.otpCode);
        } else if (error) {
          toast.error(error?.message);
        }
      }
    } catch (error) {
      if (!isRedirectError(error)) {
        toast.error("Something went wrong. Please try again later");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Verify your email"
      subtitle={`Enter the verification code sent to your email ${email}`}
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

export default SignupVerification;
