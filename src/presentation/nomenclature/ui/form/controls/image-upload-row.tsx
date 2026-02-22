"use client";

import * as React from "react";

import { cn } from "@/shared/lib/cn";

export function ImageUploadRow(props: {
  value?: string;
  onChange: (dataUrl: string) => void;
}) {
  const { value, onChange } = props;
  const fileRef = React.useRef<HTMLInputElement | null>(null);
  const hasImage = !!value;

  const boxClass = cn(
    "group relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-md",
    "border border-dashed border-gray-300 bg-gray-100/40 transition-colors",
    "hover:border-blue-500 hover:bg-blue-50/30",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
  );

  const uploadBtnLike = cn(
    "inline-flex h-8 w-[74px] items-center justify-center rounded-md border",
    "text-sm font-normal transition-colors",
    "border-gray-200 bg-white text-gray-600",
    "group-hover:border-blue-500 group-hover:text-blue-600 group-hover:bg-blue-50"
  );

  function pick() {
    fileRef.current?.click();
  }

  function onPick(file: File | null) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result ?? "");
      if (!url) return;
      onChange(url);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex items-start gap-6">
      <div className="pt-2 text-sm text-muted-foreground">Изображение:</div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          onPick(e.target.files?.[0] ?? null);
          if (e.currentTarget) e.currentTarget.value = "";
        }}
      />

      <button
        type="button"
        onClick={pick}
        className={boxClass}
        title={hasImage ? "Изменить фото" : "Загрузить фото"}
      >
        {hasImage ? (
          <>
            <img src={value} alt="" className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-black/20 group-hover:flex">
              <span
                className={cn(
                  uploadBtnLike,
                  "border-white/30 text-white bg-white/10",
                  "group-hover:border-white/40 group-hover:text-white group-hover:bg-white/15"
                )}
              >
                Загрузить
              </span>
            </div>
          </>
        ) : (
          <span className={uploadBtnLike}>Загрузить</span>
        )}
      </button>
    </div>
  );
}