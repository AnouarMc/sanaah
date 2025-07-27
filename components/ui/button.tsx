import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isSubmitting?: boolean;
}

const Button = ({
  className,
  isSubmitting,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "flex justify-center items-center cursor-pointer rounded-md text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 bg-primary hover:bg-primary/95 transition text-white h-9 px-4 py-2 w-full",
        className
      )}
      disabled={isSubmitting}
      {...props}
    >
      {isSubmitting ? (
        <Loader2 className="animate-spin" size={18} />
      ) : (
        <>{children}</>
      )}
    </button>
  );
};

export default Button;
