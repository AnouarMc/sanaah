"use client";

import z from "zod";
import toast from "react-hot-toast";
import { PasswordSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { resetPassword } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import AuthCard from "@/components/auth/auth-card";
import { isRedirectError } from "next/dist/client/components/redirect-error";

interface Props {
  email: string;
  otpCode: string;
}

const SetNewPassword = ({ email, otpCode }: Props) => {
  const searchParams = useSearchParams();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const result = PasswordSchema.safeParse(password);
      if (!result.success) {
        setError(z.treeifyError(result.error).errors[0]);
        return;
      }

      setLoading(true);
      const { success, fieldErrors, error } = await resetPassword(
        {
          email,
          password,
          otpCode,
        },
        searchParams.get("redirect") === "checkout"
      );
      if (!success) {
        if (fieldErrors?.password) {
          setError(fieldErrors.password);
        } else if (error?.message) {
          toast.error(error.message);
        }
      }
    } catch (error) {
      if (!isRedirectError(error)) {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Change your password"
      subtitle="Welcome back! Choose a new strong password and save it to proceed"
    >
      <form onSubmit={(e) => onSubmit(e)} className="space-y-5 px-6 pb-6">
        <div className="flex flex-col justify-start">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>
          </div>

          <Input
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="mt-2"
          />

          {error && (
            <p className="text-[0.8rem] mt-1 font-medium text-red-600">
              {error}
            </p>
          )}
        </div>

        <Button loading={loading} disabled={loading} className="w-full">
          Continue
        </Button>
      </form>
    </AuthCard>
  );
};

export default SetNewPassword;
