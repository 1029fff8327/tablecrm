"use client";

import * as React from "react";

import { Check, ChevronDown, Search } from "lucide-react";

import { DropdownShell } from "./dropdown-shell";
import { EmptyState } from "./empty-state";
import { Input } from "@/components/ui/input";
import type { Option } from "../types";
import { cn } from "@/shared/lib/cn";

export function SearchSelect<V extends string | number>(props: {
  value?: V;
  onChange: (v: V | undefined) => void;
  options: Option<V>[];
  placeholder: string;
  emptyText?: string;

  side?: "bottom" | "top";
  maxVisibleItems?: number;
}) {
  const {
    value,
    onChange,
    options,
    placeholder,
    emptyText = "Нет данных",
    side = "bottom",
    maxVisibleItems = 8,
  } = props;

  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");

  const selected = options.find((o) => o.value === value);

  const filtered = React.useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return options;
    return options.filter((o) => o.label.toLowerCase().includes(qq));
  }, [options, q]);

  const listMaxH = Math.max(1, maxVisibleItems) * 40;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 text-sm",
          "hover:bg-muted/20"
        )}
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>
          {selected?.label ?? placeholder}
        </span>

        <span className="ml-3 flex items-center gap-2 text-muted-foreground">
          <Search className="h-4 w-4" />
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <DropdownShell open={open} onClose={() => setOpen(false)} side={side}>
        <div className="border-b p-2">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Поиск..."
          />
        </div>

        <div className="overflow-auto" style={{ maxHeight: listMaxH }}>
          {filtered.length === 0 ? (
            <EmptyState text={emptyText} />
          ) : (
            filtered.map((o) => {
              const is = o.value === value;
              return (
                <button
                  key={String(o.value)}
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/30",
                    is && "bg-muted/30"
                  )}
                  onClick={() => {
                    onChange(is ? undefined : o.value);
                    setOpen(false);
                    setQ("");
                  }}
                >
                  <span className="truncate">{o.label}</span>
                  {is && <Check className="h-4 w-4" />}
                </button>
              );
            })
          )}
        </div>
      </DropdownShell>
    </div>
  );
}