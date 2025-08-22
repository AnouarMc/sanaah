import toast from "react-hot-toast";
import { EmailSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AuthCard from "@/components/auth/auth-card";
import { sendVerification } from "@/actions/verification";
import z from "zod";

interface Props {
  email: string;
  setEmail: (state: string) => void;
  onSuccess: () => void;
}

const ForgotPasswordEmail = ({ email, setEmail, onSuccess }: Props) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);

  const validateEmail = () => {
    const result = EmailSchema.safeParse(email);
    if (!result.success) {
      const error = z.treeifyError(result.error).errors[0];
      setError(error);
      return false;
    } else {
      setError("");
      return true;
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (!validateEmail()) {
        return;
      }

      setLoading(true);
      const { success, fieldErrors, error } = await sendVerification(email);
      if (success) {
        onSuccess();
      } else if (fieldErrors) {
        setError(fieldErrors.email);
      } else if (error?.message) {
        toast.error(error.message);
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Forgot your password?"
      subtitle="Type in your email and we'll send you a code to reset the password"
    >
      <form onSubmit={(e) => onSubmit(e)} className="space-y-5 px-6 pb-6">
        <div className="flex flex-col justify-start">
          <label className="text-sm font-medium" htmlFor="email">
            Email Address
          </label>

          <Input
            type="text"
            id="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (touched) validateEmail();
            }}
            onBlur={() => {
              setTouched(true);
              validateEmail();
            }}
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

export default ForgotPasswordEmail;
