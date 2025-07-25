"use client";

import { checkEmail } from "@/actions/user";
import { useAuthContext } from "@/providers/auth";
import { EmailSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import toast from "react-hot-toast";
import AuthCard from "./auth-card";
import z from "zod";

const SignInEmail = () => {
  const { email, setEmail } = useAuthContext();

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const checkEmailExist = async (e: FormEvent) => {
    try {
      e.preventDefault();
      setError("");
      // const validatedEmail = EmailSchema.safeParse(email);
      // if (!validatedEmail.success) {
      //   setError(z.treeifyError(validatedEmail.error).errors[0]);
      //   return;
      // }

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
      toast.error("Check your connection and try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Welcome to Sanaah"
      subtitle="Enter your email address to log in or create a Sanaah account"
    >
      <form onSubmit={(e) => checkEmailExist(e)}>
        <div>
          <label
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            id="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border focus-visible:ring-2 focus-visible:outline-none focus-visible:border-black/3 h-9 py-1 px-3"
          />
          {error && <div>{error}</div>}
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
export default SignInEmail;
