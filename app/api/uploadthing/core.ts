import { auth } from "@/auth";
import { Role } from "@prisma/client";
import { UploadThingError } from "uploadthing/server";
import { createUploadthing, type FileRouter } from "uploadthing/next";

const uploadthing = createUploadthing();

export const ourFileRouter = {
  imageUploader: uploadthing({
    image: {
      maxFileCount: 4,
    },
  })
    .middleware(async ({ req }) => {
      const user = (await auth())?.user;
      if (!user || user.role !== Role.ADMIN) {
        throw new UploadThingError("Unauthorized");
      }
      return {};
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { url: file.ufsUrl };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
