"use client";

import z from "zod";
import toast from "react-hot-toast";
import { EmailSchema } from "@/schemas";
import { signIn } from "next-auth/react";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { checkEmail } from "@/actions/user";
import { FormEvent, useState } from "react";
import Google from "@/components/icons/google";
import { useAuthContext } from "@/providers/auth";
import AuthCard from "@/components/auth/auth-card";
import { isRedirectError } from "next/dist/client/components/redirect-error";

const SignInEmail = () => {
  const { email, setEmail } = useAuthContext();

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      setError("");
      const validatedEmail = EmailSchema.safeParse(email);
      if (!validatedEmail.success) {
        setError(z.treeifyError(validatedEmail.error).errors[0]);
        return;
      }

      setIsSubmitting(true);
      const { success, error } = await checkEmail(email);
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
      title="Sign in to Sanaah"
      subtitle="Welcome back! Please sign in to continue"
    >
      <form onSubmit={(e) => onSubmit(e)} className="space-y-5 px-6 pb-6">
        <div className="flex flex-col justify-start">
          <label
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            htmlFor="email"
          >
            Email Address
          </label>

          <Input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

        <div className="flex items-center gap-x-4 py-2">
          <div className="bg-black/20 h-[1px] w-full shrink" />
          <span className="text-sm text-gray-500">or</span>
          <div className="bg-black/20 h-[1px] w-full shrink" />
        </div>

        <div>
          <button
            disabled={isSubmitting}
            type="button"
            className="cursor-pointer w-full rounded-md border border-gray-300 hover:bg-gray-100 transition h-9 px-4 py-2 flex items-center justify-center gap-2 disabled:opacity-50"
            onClick={() => signIn("google")}
          >
            <Google className="w-4" />
            Google
          </button>
        </div>
      </form>
    </AuthCard>
  );
};
export default SignInEmail;
