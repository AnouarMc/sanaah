"use client";

import toast from "react-hot-toast";
import { signin } from "@/actions/user";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";
import { FormEvent, useEffect, useState } from "react";
import { sendVerification } from "@/actions/verification";

const SignInPassword = () => {
  const { email } = useAuthContext();
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [isSubmittng, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!email) {
      router.push("/sign-in");
    }
  }, [email, router]);

  const onForgotPassword = async () => {
    const { success, error } = await sendVerification(email);
    debugger;
    if (success) {
      router.push("/sign-in/verification");
    } else {
      if (error?.name === "root") {
        toast.error(error.message);
      }
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setError("");
      setIsSubmitting(true);
      const { success, error } = await signin({ email, password });
      if (!success) {
        if (error.name === "root") {
          toast.error(error.message);
        } else {
          setError(error.message);
        }
      }
    } catch (error) {
      toast.error("Check your internet connection and try again");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <AuthCard
      title="Welcome"
      subtitle="Reconnectez-vous à votre compte Sanaah."
    >
      <form onSubmit={(e) => onSubmit(e)}>
        <div>
          <button type="button" onClick={() => onForgotPassword()}>
            Forgot password
          </button>
        </div>
        <div>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="text"
            placeholder="Password"
          />
          {error && <div>{error}</div>}
        </div>
        <button>Connect</button>
      </form>
    </AuthCard>
  );
};

export default SignInPassword;
