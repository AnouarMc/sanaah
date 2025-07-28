import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import Google from "@/components/icons/google";

interface Props {
  disabled: boolean;
  googleLoading: boolean;
  setGoogleLoading: (state: boolean) => void;
}

const SignInSocial = ({ disabled, googleLoading, setGoogleLoading }: Props) => {
  const handleGoogleSignIn = async () => {
    try {
      setGoogleLoading(true);
      await signIn("google");
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center gap-x-4 py-2">
        <div className="bg-black/20 h-[1px] w-full" />
        <span className="text-sm text-gray-500">or</span>
        <div className="bg-black/20 h-[1px] w-full" />
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={handleGoogleSignIn}
        className="cursor-pointer w-full rounded-md border border-gray-300 hover:bg-gray-100 h-9 px-4 py-2 flex items-center justify-center gap-2 disabled:pointer-events-none disabled:opacity-50 text-gray-600 text-sm font-medium"
      >
        {googleLoading ? (
          <Loader2 className="w-4 animate-spin" />
        ) : (
          <Google className="w-4" />
        )}
        Google
      </button>
    </>
  );
};

export default SignInSocial;
