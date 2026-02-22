"use client";

import * as React from "react";

import { Check, ChevronDown, Folder, Search } from "lucide-react";

import { DropdownShell } from "./dropdown-shell";
import { EmptyState } from "./empty-state";
import { Input } from "@/components/ui/input";
import type { TreeNode } from "../types";
import { cn } from "@/shared/lib/cn";

export function GlobalCategoryTreeSelect(props: {
  value?: number;
  onChange: (v?: number) => void;
  placeholder: string;
  tree: TreeNode[];

  side?: "bottom" | "top";
  maxVisibleItems?: number;
}) {
  const { value, onChange, placeholder, tree, side = "bottom", maxVisibleItems = 8 } = props;

  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [expanded, setExpanded] = React.useState<Record<number, boolean>>({});

  const selectedLabel = React.useMemo(() => {
    function walk(nodes: TreeNode[]): string | undefined {
      for (const n of nodes) {
        if (n.id === value) return n.label;
        if (n.children) {
          const x = walk(n.children);
          if (x) return x;
        }
      }
      return undefined;
    }
    return walk(tree);
  }, [tree, value]);

  function toggleExpand(id: number) {
    setExpanded((p) => ({ ...p, [id]: !p[id] }));
  }

  function shouldShowNode(n: TreeNode): boolean {
    const qq = q.trim().toLowerCase();
    if (!qq) return true;
    if (n.label.toLowerCase().includes(qq)) return true;
    if (n.children) return n.children.some(shouldShowNode);
    return false;
  }

  function render(nodes: TreeNode[], depth = 0): React.ReactNode {
    return nodes
      .filter(shouldShowNode)
      .map((n) => {
        const hasChildren = (n.children?.length ?? 0) > 0;
        const isOpen = expanded[n.id] ?? true;
        const isSelected = n.id === value;

        return (
          <div key={n.id}>
            <button
              type="button"
              className={cn(
                "flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-muted/30",
                isSelected && "bg-muted/40"
              )}
              onClick={() => {
                onChange(isSelected ? undefined : n.id);
                setOpen(false);
              }}
            >
              <span className="shrink-0" style={{ width: 16 * depth }} />

              {hasChildren ? (
                <span
                  className="inline-flex h-5 w-5 items-center justify-center rounded border text-xs"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleExpand(n.id);
                  }}
                  title="Раскрыть/скрыть"
                >
                  {isOpen ? "−" : "+"}
                </span>
              ) : (
                <span className="inline-flex h-5 w-5 items-center justify-center opacity-40">
                  <Folder className="h-4 w-4" />
                </span>
              )}

              <span className="truncate">{n.label}</span>
              {isSelected && <Check className="ml-auto h-4 w-4" />}
            </button>

            {hasChildren && isOpen && <div>{render(n.children!, depth + 1)}</div>}
          </div>
        );
      });
  }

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
        <span className={cn("truncate", !selectedLabel && "text-muted-foreground")}>
          {selectedLabel ?? placeholder}
        </span>
        <span className="ml-3 flex items-center gap-2 text-muted-foreground">
          <Search className="h-4 w-4" />
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <DropdownShell open={open} onClose={() => setOpen(false)} side={side}>
        <div className="border-b p-2">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск..." />
        </div>

        <div className="overflow-auto" style={{ maxHeight: listMaxH }}>
          {tree.filter(shouldShowNode).length === 0 ? (
            <EmptyState text="Нет данных" />
          ) : (
            render(tree)
          )}
        </div>
      </DropdownShell>
    </div>
  );
}