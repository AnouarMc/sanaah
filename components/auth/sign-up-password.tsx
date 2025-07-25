"use client";

import z from "zod";
import toast from "react-hot-toast";
import { signup } from "@/actions/user";
import { SignupSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";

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
      // if (!validatedInput.success) {
      //   const formattedErrors = z.formatError(validatedInput.error);
      //   setErrors({
      //     password: formattedErrors.password?._errors?.[0],
      //     confirmPassword: formattedErrors.confirmPassword?._errors?.[0],
      //   });
      //   return;
      // }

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
      toast.error("Check your connection and try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Enter your email address to log in or create a Sanaah account"
    >
      <form onSubmit={(e) => onSubmit(e)}>
        <div>
          <input
            placeholder="Password"
            value={password}
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border focus-visible:ring-2 focus-visible:outline-none focus-visible:border-black/3 h-9 py-1 px-3"
          />
          {errors.password && <div>{errors.password}</div>}

          <input
            placeholder="Confirm Password"
            value={confirmPassword}
            type="password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border focus-visible:ring-2 focus-visible:outline-none focus-visible:border-black/3 h-9 py-1 px-3"
          />
          {errors.confirmPassword && <div>{errors.confirmPassword}</div>}
        </div>

        <button
          className="w-full transition cursor-pointer border-black hover:bg-black hover:text-white border pb-3 pl-9 pr-9 pt-3 uppercase"
          type="submit"
        >
          Continue
        </button>
      </form>
    </AuthCard>
  );
};

export default SignupPassword;
