"use client";

import z from "zod";
import Link from "next/link";
import { useCart } from "@/hooks";
import toast from "react-hot-toast";
import getStripe from "@/lib/stripe";
import { signin } from "@/actions/user";
import { SignupSchema } from "@/schemas";
import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AuthCard from "@/components/auth/auth-card";
import SignInSocial from "@/components/auth/signin-social";
import { createCheckoutSession } from "@/actions/checkout";
import { useRouter, useSearchParams } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";

const SignIn = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [{ items: cart, delivery }] = useCart();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const disabled = loading || googleLoading;

  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>(
    {
      email: false,
      password: false,
    }
  );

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
      const { success, fieldErrors, error } = await signin(email, password);

      if (success) {
        const redirectToCheckout = searchParams.get("redirect") === "checkout";
        if (redirectToCheckout) {
          const { success, sessionId, error } = await createCheckoutSession({
            cart: cart.map(({ id, quantity }) => ({ id, quantity })),
            delivery,
          });
          if (!success) {
            toast.error(error.message);
          } else {
            const stripe = await getStripe();
            const { error } = await stripe!.redirectToCheckout({ sessionId });
            if (error) {
              throw error;
            }
          }
        } else {
          router.push("/");
        }
      } else {
        if (fieldErrors) {
          setErrors(fieldErrors);
        } else if (error) {
          toast.error(error.message);
        }
      }
    } catch (error) {
      console.log(error);
      if (!isRedirectError(error)) {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Sign in to Sanaah"
      subtitle="Welcome back! Please sign in to continue"
      footer={
        <div className="text-sm text-gray-600 text-center">
          Don't have an account?{" "}
          <Link
            href={{
              pathname: "/sign-up",
              query: searchParams.toString(),
            }}
            className="hover:underline text-primary font-medium"
          >
            Sign up
          </Link>
        </div>
      }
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
            <p className="text-[0.8rem] mt-1 font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col justify-start">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium" htmlFor="password">
              Password
            </label>

            <Link
              className="text-xs font-semibold text-primary cursor-pointer hover:underline"
              href={{
                pathname: "/forgot-password",
                query: searchParams.toString(),
              }}
            >
              Forgot password
            </Link>
          </div>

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
            <p className="text-[0.8rem] mt-1 font-medium text-red-600">
              {errors.password}
            </p>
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
};

export default SignIn;
