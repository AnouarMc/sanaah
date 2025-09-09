"use client";

import {
  generateClientDropzoneAccept,
  generatePermittedFileTypes,
} from "uploadthing/client";
import Image from "next/image";
import { Loader2, X } from "lucide-react";
import { useDropzone } from "@uploadthing/react";
import { useUploadThing } from "@/lib/uploadthing";
import { useCallback, useEffect, useState } from "react";

type Preview = { file: File; url: string; uploading: boolean };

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
        const urls: string[] = res.map((f) => f.ufsUrl);
        setPreviews((prev) =>
          prev.map((p) => {
            const match = urls.find((u) => u.includes(p.file.name));
            return match ? { ...p, url: match, uploading: false } : p;
          })
        );
        setImages([...images, ...urls]);
      },
    }
  );

  useEffect(() => {
    setPreviews(
      images.map((url, i) => ({
        file: new File([], `image-${i}`),
        url,
        uploading: false,
      }))
    );
  }, [images]);

  const onDrop = useCallback(
    (accepted: File[]) => {
      const next = accepted.map((file) => ({
        file,
        url: URL.createObjectURL(file),
        uploading: true,
      }));
      setPreviews((prev) => [...prev, ...next]);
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

  const handleRemove = (index: number) => {
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <main>
      <div
        {...getRootProps()}
        className={[
          "w-full max-w-xl rounded-md border-2 border-dashed p-8 text-center transition",
          isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300",
          isUploading ? "opacity-75" : "",
        ].join(" ")}
      >
        <input {...getInputProps()} />
        <p className="text-sm text-gray-700">
          {isDragActive
            ? "Drop the images here…"
            : "Drag & drop images here, or click to select"}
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
              className="relative aspect-square overflow-hidden rounded-xl border mt-2"
            >
              <Image
                src={p.url}
                alt={p.file.name}
                className="h-full w-full object-cover"
                width={120}
                height={120}
              />

              <button
                onClick={() => handleRemove(i)}
                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1"
              >
                <X size={16} />
              </button>

              {p.uploading && (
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
