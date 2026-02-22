"use client";

import * as React from "react";

import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/shared/lib/cn";
import { useOutsideClick } from "@/shared/lib/use-outside-click";

export function PageSizeSelect(props: {
  value: number;
  onChange: (v: number) => void;
  options: number[];
}) {
  const { value, onChange, options } = props;
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useOutsideClick(ref as unknown as React.RefObject<HTMLElement>, open, () =>
    setOpen(false)
  );

  const label = `${value} / стр.`;

  return (
    <div ref={ref} className="relative w-[120px]">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={cn(
          "flex h-9 w-full items-center justify-between rounded-md border bg-white px-3 text-sm font-normal text-slate-900 transition-colors",
          "hover:border-blue-600",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:border-blue-600",
          open && "border-blue-600 ring-2 ring-blue-600/25"
        )}
      >
        <span className="truncate">{label}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="absolute right-0 bottom-[calc(100%+6px)] z-[60] w-full rounded-md border bg-white p-1 shadow-md">
          {options.map((o) => {
            const is = o === value;
            return (
              <button
                key={o}
                type="button"
                className={cn(
                  "flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm font-normal text-slate-900",
                  "hover:bg-muted/30",
                  is && "bg-muted/30"
                )}
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
              >
                <span>{o} / стр.</span>
                {is && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}