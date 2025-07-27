"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { OTPInput, OTPInputContext } from "input-otp";

const InputOTP = ({
  className,
  containerClassName,
  ...props
}: React.ComponentPropsWithoutRef<typeof OTPInput>) => (
  <OTPInput
    containerClassName={cn(
      "flex items-center justify-center gap-2 has-[:disabled]:opacity-50",
      containerClassName
    )}
    className={cn("disabled:cursor-not-allowed", className)}
    {...props}
  />
);

const InputOTPGroup = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) => (
  <div className={cn("flex items-center", className)} {...props} />
);

const InputOTPSlot = ({
  index,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  index: number;
}) => {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, isActive } = inputOTPContext.slots[index];

  return (
    <div
      className={cn(
        "relative flex items-center justify-center border-y border-r border-gray-300 shadow-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md font-semibold w-10 h-10 text-lg duration-200",
        isActive && "z-10 ring-2 ring-black/5 border-black/30",
        className
      )}
      {...props}
    >
      {char}
    </div>
  );
};

export { InputOTP, InputOTPGroup, InputOTPSlot };
