"use client";

import z from "zod";
import toast from "react-hot-toast";
import { signup } from "@/actions/user";
import { SignupSchema } from "@/schemas";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { FormEvent, useState } from "react";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";
import { isRedirectError } from "next/dist/client/components/redirect-error";

const SignupPassword = () => {
  const { email, otpCode } = useAuthContext();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});

  const onSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      setErrors({});
      const validatedInput = SignupSchema.safeParse({
        email,
        otpCode,
        password,
        confirmPassword,
      });
      if (!validatedInput.success) {
        const formattedErrors = z.formatError(validatedInput.error);
        setErrors({
          password: formattedErrors.password?._errors?.[0],
          confirmPassword: formattedErrors.confirmPassword?._errors?.[0],
        });
        return;
      }

      setIsSubmitting(true);
      const response = await signup({
        email,
        password,
        confirmPassword,
        otpCode,
      });

      if (!response.success) {
        if (response.errors) {
          setErrors(response.errors);
        }

        if (response.error?.name === "root") {
          toast.error(response.error.message);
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
      title="Create your account"
      subtitle="Set your password to proceed"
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
          </div>

          <Input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            className="mt-2"
          />

          {errors.password && (
            <p className="text-[0.8rem] mt-1 font-medium text-red-600">
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex flex-col justify-start">
          <div className="flex justify-between items-center">
            <label
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              htmlFor="confirm-password"
            >
              Confirm password
            </label>
          </div>

          <Input
            type="password"
            id="confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isSubmitting}
            className="mt-2"
          />

          {errors.confirmPassword && (
            <p className="text-[0.8rem] mt-1 font-medium text-red-600">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <Button isSubmitting={isSubmitting}>Continue</Button>
      </form>
    </AuthCard>
  );
};

export default SignupPassword;
