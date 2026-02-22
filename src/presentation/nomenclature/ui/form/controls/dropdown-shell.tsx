"use client";

import * as React from "react";

import { cn } from "@/shared/lib/cn";
import { useOutsideClick } from "@/shared/lib/use-outside-click";

export function DropdownShell(props: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "bottom" | "top";
}) {
  const { open, onClose, children, side = "bottom" } = props;

  const ref = React.useRef<HTMLDivElement>(null);

  useOutsideClick(ref as unknown as React.RefObject<HTMLElement>, open, onClose);

  if (!open) return null;

  const pos =
    side === "top"
      ? "absolute left-0 bottom-[calc(100%+6px)]"
      : "absolute left-0 top-[calc(100%+6px)]";

  return (
    <div
      ref={ref}
      className={cn(pos, "z-[60] w-full rounded-md border bg-white shadow-md")}
    >
      {children}
    </div>
  );
}