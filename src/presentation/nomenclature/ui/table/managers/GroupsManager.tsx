"use client";

import * as React from "react";

import { PackageOpen, Plus, Trash2, X } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { stableKey, typeLabel } from "../utils";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { NomenclaturePickerDialog } from "@/presentation/nomenclature/ui/nomenclature-picker-dialog";
import { cn } from "@/shared/lib/cn";
import { toast } from "sonner";

export function GroupsManager(props: {
  allItems: Nomenclature[];
  barcodesByKey: Record<string, string[]>;
  groups: { id: string; name: string }[];
  setGroups: React.Dispatch<React.SetStateAction<{ id: string; name: string }[]>>;
  selectedGroupId: string;
  setSelectedGroupId: (id: string) => void;
  groupItems: Record<string, { itemKey: string; main?: boolean }[]>;
  setGroupItems: React.Dispatch<
    React.SetStateAction<Record<string, { itemKey: string; main?: boolean }[]>>
  >;
}) {
  const {
    allItems,
    barcodesByKey,
    groups,
    setGroups,
    selectedGroupId,
    setSelectedGroupId,
    groupItems,
    setGroupItems,
  } = props;

  const [newGroupName, setNewGroupName] = React.useState("");
  const [createOpen, setCreateOpen] = React.useState(false);
  const createInputRef = React.useRef<HTMLInputElement | null>(null);

  const [pickerOpen, setPickerOpen] = React.useState(false);
  const [pickerQuery, setPickerQuery] = React.useState("");

  const [suggestOpen, setSuggestOpen] = React.useState(false);
  const suggestWrapRef = React.useRef<HTMLDivElement | null>(null);

  const PICK_W = 120;
  const selected = groupItems[selectedGroupId] ?? [];

  const iconBtnBlue = cn(
    "transition-colors",
    "hover:border-blue-600 hover:bg-blue-50",
    "focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:border-blue-600"
  );
  const iconBlue = cn(
    "transition-colors",
    "group-hover:text-blue-600 group-focus-visible:text-blue-600"
  );

  const inputBlueFocus = cn(
    "transition-colors",
    "hover:border-blue-400",
    "focus-visible:border-blue-500",
    "focus-visible:ring-2 focus-visible:ring-blue-500/20",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-white"
  );

  function addGroup() {
    const name = newGroupName.trim();
    if (!name) {
      toast.error("Введите название группы");
      return;
    }

    const id = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    setGroups((prev) => [{ id, name }, ...prev]);
    setSelectedGroupId(id);

    setNewGroupName("");
    setCreateOpen(false);
  }

  function deleteGroup(id: string) {
    setGroups((prev) => prev.filter((g) => g.id !== id));
    setGroupItems((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

    if (selectedGroupId === id) {
      const next = groups.find((g) => g.id !== id);
      if (next) setSelectedGroupId(next.id);
    }
  }

  function addItemsToGroup(picked: Nomenclature[]) {
    if (!picked.length) return;

    const existing = groupItems[selectedGroupId] ?? [];
    const existingSet = new Set(existing.map((x) => x.itemKey));

    const toAdd = picked
      .map((it) => stableKey(it))
      .filter((k) => !existingSet.has(k))
      .map((k) => ({ itemKey: k, main: false }));

    setGroupItems((prev) => ({
      ...prev,
      [selectedGroupId]: [...existing, ...toAdd],
    }));

    toast.success("Добавлено в группу (локально)");
  }

  function removeItemFromGroup(itemKey: string) {
    setGroupItems((prev) => ({
      ...prev,
      [selectedGroupId]: (prev[selectedGroupId] ?? []).filter((x) => x.itemKey !== itemKey),
    }));
  }

  function toggleMain(itemKey: string, v: boolean) {
    setGroupItems((prev) => ({
      ...prev,
      [selectedGroupId]: (prev[selectedGroupId] ?? []).map((x) =>
        x.itemKey === itemKey ? { ...x, main: v } : x
      ),
    }));
  }

  const selectedRows = selected.map((x) => {
    const it = allItems.find((a) => stableKey(a) === x.itemKey);
    return { meta: x, item: it };
  });

  const filteredSuggest = React.useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    const base = q
      ? allItems.filter((it) => (it.name ?? "").toLowerCase().includes(q))
      : allItems;
    return base.slice(0, 8);
  }, [allItems, pickerQuery]);

  React.useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const root = suggestWrapRef.current;
      if (!root) return;
      if (!root.contains(e.target as any)) setSuggestOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  React.useEffect(() => {
    if (!createOpen) return;
    const t = window.setTimeout(() => createInputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [createOpen]);

  return (
    <>
      <NomenclaturePickerDialog
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        items={allItems}
        barcodesByKey={barcodesByKey}
        initialQuery={pickerQuery}
        onConfirm={(picked) => addItemsToGroup(picked)}
      />

      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-3 md:pr-6">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold">Список групп</div>

            <Popover open={createOpen} onOpenChange={setCreateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={cn("group h-9 w-9", iconBtnBlue)}
                  title="Добавить группу"
                >
                  <Plus className={cn("h-4 w-4", iconBlue)} />
                </Button>
              </PopoverTrigger>

              <PopoverContent
                align="end"
                side="bottom"
                sideOffset={8}
                className={cn("w-[260px] p-3")}
              >
                <div className="space-y-2">
                  <Input
                    ref={createInputRef}
                    placeholder="Название группы"
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") addGroup();
                    }}
                    className={cn("h-10", inputBlueFocus)}
                  />

                  <Button
                    type="button"
                    className="h-10 w-full bg-blue-600 text-white hover:bg-blue-700"
                    onClick={addGroup}
                  >
                    Создать
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            {groups.map((g) => (
              <div
                key={g.id}
                className={cn(
                  "flex items-center justify-between rounded-md border px-3 py-2 transition-colors",
                  g.id === selectedGroupId ? "bg-muted/30" : "hover:bg-muted/30"
                )}
              >
                <button
                  type="button"
                  className="text-left text-sm"
                  onClick={() => setSelectedGroupId(g.id)}
                >
                  {g.name}
                </button>

                <Button
                  variant="ghost"
                  size="icon"
                  className={cn("group h-8 w-8", "hover:bg-blue-50")}
                  onClick={() => deleteGroup(g.id)}
                  title="Удалить группу"
                >
                  <Trash2 className={cn("h-4 w-4", "text-muted-foreground", iconBlue)} />
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:block md:col-span-9 md:border-l md:border-gray-200 md:pl-6">
          <div className="text-[15px] font-semibold text-gray-900">Выбор номенклатуры</div>

          <div className="relative mt-2" ref={suggestWrapRef}>
            <div
              className={cn(
                "flex w-full items-stretch overflow-hidden rounded-md border bg-white transition-colors",
                "hover:border-blue-400 focus-within:border-blue-500",
                "focus-within:ring-2 focus-within:ring-blue-500/20"
              )}
            >
              <Button
                type="button"
                className="rounded-none rounded-l-md bg-blue-600 hover:bg-blue-700 text-white"
                style={{ width: PICK_W }}
                onClick={() => setPickerOpen(true)}
              >
                Выбрать
              </Button>

              <input
                className={cn("flex-1 bg-transparent px-4 text-sm outline-none")}
                value={pickerQuery}
                onChange={(e) => {
                  setPickerQuery(e.target.value);
                  setSuggestOpen(true);
                }}
                onFocus={() => setSuggestOpen(true)}
                onClick={() => setSuggestOpen(true)}
                placeholder=""
              />
            </div>

            {suggestOpen && (
              <div
                className={cn(
                  "absolute z-50 mt-2 rounded-md border bg-white shadow-lg",
                  "max-h-64 overflow-auto"
                )}
                style={{ left: PICK_W, width: `calc(100% - ${PICK_W}px)` }}
              >
                {filteredSuggest.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-muted-foreground">
                    Ничего не найдено
                  </div>
                ) : (
                  filteredSuggest.map((it) => (
                    <button
                      key={stableKey(it)}
                      type="button"
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-sm transition-colors",
                        "hover:bg-muted/50"
                      )}
                      onClick={() => {
                        addItemsToGroup([it]);
                        setSuggestOpen(false);
                        setPickerQuery("");
                      }}
                      title={it.name ?? ""}
                    >
                      <span className="min-w-0 flex-1 truncate">{it.name}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {typeLabel(it.type)}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="mt-7 text-[15px] font-semibold text-gray-900">Детали группы</div>

          <div className="mt-2 rounded-md border overflow-hidden">
            <div className="grid grid-cols-12 border-b px-4 py-3 bg-[#f6f7f9] text-[13px] font-semibold text-gray-900">
              <div className="col-span-9">Название номенклатуры</div>
              <div className="col-span-2 border-l border-gray-200 pl-4">Главная</div>
              <div className="col-span-1 border-l border-gray-200 pl-2 text-right" />
            </div>

            {selectedRows.length === 0 ? (
              <div className="flex h-56 flex-col items-center justify-center gap-3 text-muted-foreground">
                <PackageOpen className="h-10 w-10 opacity-60" />
                <div className="text-sm">Нет данных</div>
              </div>
            ) : (
              selectedRows.map(({ meta, item }, idx) => (
                <div
                  key={meta.itemKey}
                  className={cn(
                    "grid grid-cols-12 items-center px-4 py-3 text-sm transition-colors",
                    "hover:bg-muted/30",
                    idx !== selectedRows.length - 1 && "border-b border-gray-100"
                  )}
                >
                  <div className="col-span-9 text-gray-900">{item?.name ?? meta.itemKey}</div>

                  <div className="col-span-2 border-l border-gray-200 pl-4">
                    <Checkbox
                      checked={!!meta.main}
                      onCheckedChange={(v: any) => toggleMain(meta.itemKey, Boolean(v))}
                    />
                  </div>

                  <div className="col-span-1 border-l border-gray-200 pl-2 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItemFromGroup(meta.itemKey)}
                      title="Удалить из группы"
                      className={cn("group", "hover:bg-blue-50")}
                    >
                      <X className={cn("h-4 w-4 text-muted-foreground", iconBlue)} />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="md:hidden">
          <div className="text-[15px] font-semibold text-gray-900">Выбор номенклатуры</div>
        </div>
      </div>
    </>
  );
}