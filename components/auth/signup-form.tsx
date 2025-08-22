import z from "zod";
import Link from "next/link";
import toast from "react-hot-toast";
import { SignupSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import AuthCard from "@/components/auth/auth-card";
import { validateSignupParams } from "@/actions/user";
import SignInSocial from "@/components/auth/signin-social";

interface Props {
  email: string;
  password: string;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  onSuccess: () => void;
}

export default function SignupForm({
  email,
  password,
  setEmail,
  setPassword,
  onSuccess,
}: Props) {
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>(
    {
      email: false,
      password: false,
    }
  );

  const disabled = loading || googleLoading;

  const schema = SignupSchema.omit({ otpCode: true });
  const validateField = (field: "email" | "password", value: string) => {
    const result = schema.safeParse({ email, password, [field]: value });
    if (!result.success) {
      const errors = z.treeifyError(result.error);
      setErrors((prev) => ({
        ...prev,
        [field]: errors.properties?.[field]?.errors[0],
      }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const schema = SignupSchema.omit({ otpCode: true });
      const result = schema.safeParse({ email, password });
      if (!result.success) {
        const errors = z.treeifyError(result.error);
        setErrors({
          email: errors.properties?.email?.errors[0],
          password: errors.properties?.password?.errors[0],
        });
        return;
      }

      setLoading(true);
      const { success, fieldErrors, error } = await validateSignupParams(
        email,
        password
      );

      if (success) {
        onSuccess();
      } else if (fieldErrors) {
        setErrors(fieldErrors);
      } else if (error) {
        toast.error(error.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again later");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Welcome! Please fill in the details to get started."
      footer={
        <div className="text-sm text-gray-600 text-center">
          Already have an account?{" "}
          <Link
            href={{
              pathname: "/sign-in",
              query: searchParams.toString(),
            }}
            className="hover:underline text-primary font-medium"
          >
            Sign in
          </Link>
        </div>
      }
    >
      <form onSubmit={onSubmit} className="space-y-5 px-6 pb-6">
        <div className="flex flex-col justify-start">
          <label htmlFor="email" className="text-sm font-medium leading-none">
            Email Address
          </label>
          <Input
            type="text"
            id="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (touched.email) {
                validateField("email", e.target.value);
              }
            }}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, email: true }));
              validateField("email", email);
            }}
            disabled={disabled}
            className="mt-2"
          />
          {errors.email && (
            <p className="text-sm text-red-600 mt-1">{errors.email}</p>
          )}
        </div>

        <div className="flex flex-col justify-start">
          <label
            htmlFor="password"
            className="text-sm font-medium leading-none"
          >
            Password
          </label>
          <Input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (touched.password) {
                validateField("password", e.target.value);
              }
            }}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, password: true }));
              validateField("password", password);
            }}
            disabled={disabled}
            className="mt-2"
          />
          {errors.password && (
            <p className="text-sm text-red-600 mt-1">{errors.password}</p>
          )}
        </div>

        <Button loading={loading} disabled={disabled} className="w-full">
          Continue
        </Button>

        <SignInSocial
          disabled={disabled}
          googleLoading={googleLoading}
          setGoogleLoading={setGoogleLoading}
        />
      </form>
    </AuthCard>
  );
}
