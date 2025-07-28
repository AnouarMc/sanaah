"use client";

import z from "zod";
import Input from "@/components/ui/input";
import { PasswordSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import Button from "@/components/ui/button";
import AuthCard from "@/components/auth/auth-card";
import { resetPassword } from "@/actions/user";

const SetNewPassword = ({
  email,
  otpCode,
}: {
  email: string;
  otpCode: string;
}) => {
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
      const { success } = await resetPassword({ email, password, otpCode });
      if (!success) {
      }
    } catch (error) {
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

        <Button loading={loading} disabled={loading}>
          Continue
        </Button>
      </form>
    </AuthCard>
  );
};

export default SetNewPassword;
