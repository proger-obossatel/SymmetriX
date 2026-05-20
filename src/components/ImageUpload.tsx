"use client";

import { useCallback, useRef } from "react";
import { motion } from "framer-motion";

interface ImageUploadProps {
  onImageSelect: (src: string) => void;
  hasImage: boolean;
}

export function ImageUpload({ onImageSelect, hasImage }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === "string") onImageSelect(result);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (hasImage) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-void/60 backdrop-blur-sm"
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
    >
      <div
        className="glass-panel flex cursor-pointer flex-col items-center gap-4 border-dashed border-accent/30 p-12 transition-colors hover:border-accent/60"
        onClick={() => inputRef.current?.click()}
      >
        <div className="rounded-2xl bg-accent/10 p-4">
          <svg
            className="h-10 w-10 text-accent"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-lg font-medium">Drop image or click to upload</p>
          <p className="mt-1 text-sm text-white/40">PNG, JPG, WEBP — instant analysis</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>
    </motion.div>
  );
}
