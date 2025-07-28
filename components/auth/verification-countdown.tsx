"use client";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { sendVerification } from "@/actions/verification";

const counterValue = 30;

interface Props {
  loading: boolean;
  email: string;
}

const VerificationCountdown = ({ email, loading }: Props) => {
  const [counter, setCounter] = useState(counterValue);

  const resendVerification = async () => {
    if (counter <= 0) {
      setCounter(counterValue);
      const { success, error } = await sendVerification(email);
      if (!success && error?.message) {
        toast.error(error.message);
      }
    }
  };

  useEffect(() => {
    const handle = setInterval(
      () =>
        setCounter((counter) => {
          if (counter > 0) return --counter;
          return 0;
        }),
      1000
    );
    return () => clearInterval(handle);
  }, []);

  return (
    <button
      className="disabled:opacity-50 disabled:pointer-events-none text-xs font-semibold text-primary w-full text-center cursor-pointer hover:underline"
      disabled={loading || counter > 0}
      onClick={resendVerification}
    >
      Didn&apos;t receive code? Resend {counter > 0 && `(${counter})`}
    </button>
  );
};
export default VerificationCountdown;
