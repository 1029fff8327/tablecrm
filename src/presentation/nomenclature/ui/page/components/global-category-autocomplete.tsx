"use client";

import * as React from "react";

import { Check, Folder, Search } from "lucide-react";

import { DropdownShell } from "./dropdown-shell";
import { EmptyState } from "./empty-state";
import { Input } from "@/components/ui/input";
import type { TreeNode } from "../options.mock";
import { blueHoverFocus } from "../styles";
import { cn } from "@/shared/lib/cn";

export function GlobalCategoryAutocomplete(props: {
  value?: number;
  onChange: (v?: number) => void;
  placeholder: string;
  tree: TreeNode[];
}) {
  const { value, onChange, placeholder, tree } = props;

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

  React.useEffect(() => {
    if (!open) setQ(selectedLabel ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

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
                "flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-muted/30",
                isSelected && "bg-muted/40"
              )}
              onClick={() => {
                onChange(isSelected ? undefined : n.id);
                setOpen(false);
                setQ(isSelected ? "" : n.label);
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
          setQ(selectedLabel ?? "");
        }}
      >
        <div className="max-h-[360px] overflow-auto p-1">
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