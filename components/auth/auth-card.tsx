"use client";

import Link from "next/link";
import Logo from "@/components/icons/logo";

interface Props {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const AuthCard = ({ title, subtitle, children, footer }: Props) => {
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

        {footer && (
          <div className="bg-gray-100 text-sm text-center py-3 rounded-b-xl border-t border-gray-300">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
export default AuthCard;
