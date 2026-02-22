"use client";

import * as React from "react";

import { Check, ChevronDown, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { DropdownShell } from "./dropdown-shell";
import { EmptyState } from "./empty-state";
import { Input } from "@/components/ui/input";
import type { Option } from "../types";
import { cn } from "@/shared/lib/cn";

export function SearchMultiSelect(props: {
  value: string[];
  onChange: (v: string[]) => void;
  options: Option<string>[];
  placeholder: string;
  emptyText?: string;
  allowCreate?: boolean;

  side?: "bottom" | "top";
  maxVisibleItems?: number;
}) {
  const {
    value,
    onChange,
    options,
    placeholder,
    emptyText = "Нет данных",
    allowCreate = true,
    side = "bottom",
    maxVisibleItems = 8,
  } = props;

  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");

  const selectedSet = React.useMemo(() => new Set(value), [value]);

  const filtered = React.useMemo(() => {
    const qq = q.trim().toLowerCase();
    if (!qq) return options;
    return options.filter((o) => o.label.toLowerCase().includes(qq));
  }, [options, q]);

  function toggle(v: string) {
    const next = new Set(selectedSet);
    if (next.has(v)) next.delete(v);
    else next.add(v);
    onChange(Array.from(next));
  }

  function addCustom(raw: string) {
    const s = raw.trim();
    if (!s) return;
    if (selectedSet.has(s)) return;
    onChange([...value, s]);
  }

  const listMaxH = Math.max(1, maxVisibleItems) * 40;

  return (
    <div className="space-y-2">
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 text-sm",
            "hover:bg-muted/20"
          )}
        >
          <span className={cn("truncate", value.length === 0 && "text-muted-foreground")}>
            {value.length === 0 ? placeholder : `Выбрано: ${value.length}`}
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
              onKeyDown={(e) => {
                if (!allowCreate) return;
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustom(q);
                  setQ("");
                }
              }}
            />
          </div>

          <div className="overflow-auto" style={{ maxHeight: listMaxH }}>
            {filtered.length === 0 ? (
              <EmptyState text={emptyText} />
            ) : (
              filtered.map((o) => {
                const is = selectedSet.has(o.value);
                return (
                  <button
                    key={o.value}
                    type="button"
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/30",
                      is && "bg-muted/30"
                    )}
                    onClick={() => toggle(o.value)}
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

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="cursor-pointer"
              title="Нажми чтобы удалить"
              onClick={() => onChange(value.filter((x) => x !== t))}
            >
              {t} ✕
            </Badge>
          ))}
        </div>
      )}

      {allowCreate && (
        <div className="text-xs text-muted-foreground">
          Можно вписать своё и нажать <b>Enter</b> — добавится как “создать новый”.
        </div>
      )}
    </div>
  );
}