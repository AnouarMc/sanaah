"use client";

import Logo from "@/components/logo";
import { useAuthContext } from "@/providers/auth";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const AuthCard = ({ title, subtitle, children }: AuthCardProps) => {
  const { email } = useAuthContext();

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="w-sm max-w-full mx-auto text-center">
        <div className="flex flex-col space-y-1.5 p-6">
          <Logo />
          <div className="font-medium text-lg">{title}</div>
          <div className="text-gray-600">{subtitle}</div>
        </div>

        {children}
      </div>
    </div>
  );
};
export default AuthCard;
