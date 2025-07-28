"use client";

import { EmailSchema, SignupSchema } from "@/schemas";
import z from "zod";

const page = () => {
  return (
    <button
      onClick={() => {
        const result = EmailSchema.safeParse("email");
        if (!result.success) {
          const tree1 = z.treeifyError(result.error);
          debugger;
        }

        const result2 = SignupSchema.safeParse({ email: "email" });
        if (!result2.success) {
          const tree2 = z.treeifyError(result2.error);
          debugger;
        }
      }}
    >
      Click
    </button>
  );
};

export default page;
