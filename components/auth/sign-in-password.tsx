"use client";

import toast from "react-hot-toast";
import { signin } from "@/actions/user";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";
import { FormEvent, useEffect, useState } from "react";
import { sendVerification } from "@/actions/verification";
import { isRedirectError } from "next/dist/client/components/redirect-error";

const SignInPassword = () => {
  const { email } = useAuthContext();
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      if (!isRedirectError(error)) {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <AuthCard
      title="Enter your password"
      subtitle={`Enter the password associated with your account ${email}`}
    >
      <form onSubmit={(e) => onSubmit(e)} className="space-y-5 px-6 pb-6">
        <div className="flex flex-col justify-start">
          <div className="flex justify-between items-center">
            <label
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              htmlFor="password"
            >
              Password
            </label>
            <button
              type="button"
              className="text-xs font-semibold text-primary cursor-pointer hover:underline"
              onClick={() => onForgotPassword()}
            >
              Forgot password
            </button>
          </div>

          <Input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            className="mt-2"
          />

          {error && (
            <p className="text-[0.8rem] mt-1 font-medium text-red-600">
              {error}
            </p>
          )}
        </div>

        <Button isSubmitting={isSubmitting}>Continue</Button>
      </form>
    </AuthCard>
  );
};

export default SignInPassword;
