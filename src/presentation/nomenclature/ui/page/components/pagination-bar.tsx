"use client";

import * as React from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/shared/lib/cn";

type PageToken = number | "…";

function buildPageTokens(total: number, current: number): PageToken[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  if (current <= 3) return [1, 2, 3, 4, "…", total];
  if (current >= total - 2) return [1, "…", total - 3, total - 2, total - 1, total];

  return [1, "…", current - 1, current, current + 1, "…", total];
}

export function PaginationBar(props: {
  page: number;
  totalPages: number;
  onChange: (p: number) => void;
}) {
  const { page, totalPages, onChange } = props;

  const tokens = React.useMemo(
    () => buildPageTokens(totalPages, page),
    [totalPages, page]
  );

  const baseBtn =
    "h-9 w-9 rounded-md border bg-white text-sm font-normal transition-colors";
  const normal =
    "border-slate-200 text-slate-900 hover:bg-muted/30 hover:border-slate-300";
  const active =
    "border-blue-600 text-blue-600 hover:bg-muted/30 hover:border-blue-600";
  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:border-blue-600";

  const arrowBtn =
    "h-9 w-9 rounded-md text-slate-500 transition-colors hover:bg-muted/30 hover:text-slate-700";
  const arrowDisabled = "opacity-40 pointer-events-none";

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={cn(arrowBtn, focus, page === 1 && arrowDisabled)}
        onClick={() => onChange(Math.max(1, page - 1))}
        aria-label="Назад"
      >
        <ChevronLeft className="mx-auto h-4 w-4" />
      </button>

      <div className="flex items-center gap-2">
        {tokens.map((t, idx) => {
          if (t === "…") {
            return (
              <span
                key={`dots-${idx}`}
                className="flex h-9 w-9 select-none items-center justify-center text-sm text-muted-foreground"
              >
                …
              </span>
            );
          }

          const is = t === page;
          return (
            <button
              key={t}
              type="button"
              className={cn(baseBtn, is ? active : normal, focus)}
              onClick={() => onChange(t)}
            >
              {t}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={cn(arrowBtn, focus, page === totalPages && arrowDisabled)}
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        aria-label="Вперёд"
      >
        <ChevronRight className="mx-auto h-4 w-4" />
      </button>
    </div>
  );
}