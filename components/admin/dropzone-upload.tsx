"use client";

import {
  generateClientDropzoneAccept,
  generatePermittedFileTypes,
} from "uploadthing/client";
import { Loader2 } from "lucide-react";
import { useDropzone } from "@uploadthing/react";
import { useUploadThing } from "@/lib/uploadthing";
import { useCallback, useEffect, useState } from "react";

type Preview = { file: File; url: string };

interface Props {
  images: string[];
  setImages: (urls: string[]) => void;
}

const DropzoneUpload = ({ images, setImages }: Props) => {
  const [previews, setPreviews] = useState<Preview[]>([]);

  const { startUpload, isUploading, routeConfig } = useUploadThing(
    "imageUploader",
    {
      onClientUploadComplete: (res) => {
        const urls = res.map((f) => f.ufsUrl);
        setImages(urls);
        setPreviews((prev) =>
          prev.map((p, i) => ({ ...p, url: urls[i] ?? p.url }))
        );
      },
    }
  );

  useEffect(() => {
    setPreviews(
      images.map((url, i) => ({
        file: new File([], `image-${i}`),
        url,
      }))
    );
  }, [images]);

  const onDrop = useCallback(
    (accepted: File[]) => {
      const next = accepted.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));
      setPreviews(next);
      startUpload(accepted);
    },
    [startUpload]
  );

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: generateClientDropzoneAccept(
      generatePermittedFileTypes(routeConfig).fileTypes
    ),
    multiple: true,
  });

  return (
    <main>
      <div
        {...getRootProps()}
        className={[
          "w-full max-w-xl rounded-2xl border-2 border-dashed p-8 text-center transition",
          isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300",
          isUploading ? "opacity-75" : "",
        ].join(" ")}
      >
        <input {...getInputProps()} />
        <p className="text-sm text-gray-700">
          {isDragActive
            ? "Drop the files here…"
            : "Drag & drop files here, or click to select"}
        </p>
        {routeConfig && (
          <p className="mt-1 text-xs text-gray-400">
            {generatePermittedFileTypes(routeConfig).fileTypes.join(", ")}
          </p>
        )}
      </div>

      {!!previews.length && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {previews.map((p, i) => (
            <div
              key={`${p.file.name}-${i}`}
              className="relative aspect-square overflow-hidden rounded-xl border"
            >
              <img
                src={p.url}
                alt={p.file.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/40 px-2 py-1 text-[10px] text-white">
                {p.file.name}
              </div>
              {isUploading && (
                <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] flex justify-center items-center">
                  <Loader2 className="animate-spin" size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default DropzoneUpload;
