"use client";

import * as React from "react";

import { Check, Search } from "lucide-react";

import { DropdownShell } from "./dropdown-shell";
import { EmptyState } from "./empty-state";
import { Input } from "@/components/ui/input";
import type { Option } from "../options.mock";
import { blueHoverFocus } from "../styles";
import { cn } from "@/shared/lib/cn";

export function AutocompleteSelect<V extends string | number>(props: {
  value?: V;
  onChange: (v?: V) => void;
  options: Option<V>[];
  placeholder: string;
  emptyText?: string;
}) {
  const { value, onChange, options, placeholder, emptyText = "Нет данных" } =
    props;

  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");

  const sorted = React.useMemo(
    () => [...options].sort((a, b) => a.label.localeCompare(b.label, "ru")),
    [options]
  );

  const selected = React.useMemo(
    () => sorted.find((o) => o.value === value),
    [sorted, value]
  );

  React.useEffect(() => {
    if (!open) setQ(selected?.label ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const filtered = React.useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return sorted;
    return sorted.filter((o) => o.label.toLowerCase().includes(qq));
  }, [sorted, q]);

  return (
    <div className="relative">
      <div className="relative">
        <Input
          className={cn("h-9 pr-9", blueHoverFocus)}
          value={q}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            const v = e.target.value;
            setQ(v);
            setOpen(true);
            if (!v.trim()) onChange(undefined);
          }}
        />
        <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      </div>

      <DropdownShell
        open={open}
        onClose={() => {
          setOpen(false);
          setQ(selected?.label ?? "");
        }}
      >
        <div className="max-h-[320px] overflow-auto p-1">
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
                    "flex w-full items-center justify-between rounded px-3 py-2 text-left text-sm hover:bg-muted/30",
                    is && "bg-muted/30"
                  )}
                  onClick={() => {
                    onChange(o.value);
                    setQ(o.label);
                    setOpen(false);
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