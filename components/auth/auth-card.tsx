"use client";

import Link from "next/link";
import Logo from "@/components/icons/logo";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const AuthCard = ({ title, subtitle, children }: AuthCardProps) => {
  return (
    <div className="min-h-screen flex items-center">
      <div className="rounded-xl border border-black/20 bg-white w-[360px] max-w-full mx-auto shadow-xl">
        <div className="flex flex-col space-y-1.5 p-6 text-center">
          <Link href="/">
            <Logo className="w-20 mx-auto" />
          </Link>
          <div className="mt-4 font-semibold leading-none tracking-tight">
            {title}
          </div>
          <div className="text-sm text-muted-foreground text-gray-500">
            {subtitle}
          </div>
        </div>

        {children}
      </div>
    </div>
  );
};
export default AuthCard;
