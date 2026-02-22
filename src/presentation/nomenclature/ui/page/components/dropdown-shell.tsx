"use client";

import * as React from "react";

import { useOutsideClick } from "@/shared/lib/use-outside-click";

export function DropdownShell(props: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const { open, onClose, children } = props;
  const ref = React.useRef<HTMLDivElement>(null);

  useOutsideClick(ref as unknown as React.RefObject<HTMLElement>, open, onClose);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className="absolute left-0 top-[calc(100%+6px)] z-[60] w-full rounded-md border bg-white shadow-md"
    >
      {children}
    </div>
  );
}