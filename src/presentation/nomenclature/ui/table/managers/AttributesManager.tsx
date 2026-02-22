"use client";

import * as React from "react";

import { ChevronDown, PackageOpen, Plus, Save, Trash2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { cn } from "@/shared/lib/cn";
import { stableKey } from "../utils";

export function AttributesManager(props: {
  item: Nomenclature;
  attrsByKey: Record<string, { name: string; value: string }[]>;
  setAttrsByKey: React.Dispatch<
    React.SetStateAction<Record<string, { name: string; value: string }[]>>
  >;
}) {
  const { attrsByKey, setAttrsByKey } = props;
  const k = stableKey(props.item);

  const list = attrsByKey[k] ?? [];

  const [editing, setEditing] = React.useState(false);

  const [types, setTypes] = React.useState<string[]>(["Дальность", "ТестФ", "Высота"]);

  const [attrType, setAttrType] = React.useState("");
  const [attrValue, setAttrValue] = React.useState("");

  const [typeOpen, setTypeOpen] = React.useState(false);
  const [creatingType, setCreatingType] = React.useState(false);
  const [typeDraft, setTypeDraft] = React.useState("");

  function saveAttribute() {
    const n = attrType.trim();
    const v = attrValue.trim();
    if (!n || !v) return;

    setAttrsByKey((prev) => ({
      ...prev,
      [k]: [...(prev[k] ?? []), { name: n, value: v }],
    }));

    setAttrType("");
    setAttrValue("");
    setEditing(false);
  }

  function removeAttribute(i: number) {
    setAttrsByKey((prev) => ({
      ...prev,
      [k]: (prev[k] ?? []).filter((_, idx) => idx !== i),
    }));
  }

  function removeType(t: string) {
    setTypes((prev) => prev.filter((x) => x !== t));
    if (attrType === t) setAttrType("");
  }

  function createType() {
    const v = typeDraft.trim();
    if (!v) return;
    setTypes((prev) => (prev.includes(v) ? prev : [...prev, v]));
    setAttrType(v);
    setTypeDraft("");
    setCreatingType(false);
    setTypeOpen(false);
  }

  const topActionBtn = cn(
    "w-full rounded-md border border-dashed border-gray-300 bg-white py-3",
    "text-sm font-medium text-gray-700 transition-colors",
    "hover:border-blue-500 hover:text-blue-600",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
  );

  const headerRow = cn(
    "grid grid-cols-12 px-4 py-3",
    "bg-[#f6f7f9] border-b border-gray-200",
    "text-[14px] font-semibold text-gray-900"
  );

  const cellSep = "border-l border-gray-200";
  const SELECT_W = "max-w-[280px]";
  const showBottomLine = !(editing && list.length === 0);

  const controlHover = cn(
    "hover:border-blue-500",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:border-blue-500",
    "transition-colors"
  );

  const rowDeleteBtn = cn(
    "h-10 w-10 rounded-md border border-transparent",
    "text-gray-700",
    "hover:border-blue-600 hover:bg-muted/30 hover:text-blue-600",
    "focus-visible:border-blue-600 focus-visible:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-0",
    "transition-colors"
  );

  return (
    <div className="mt-2">
      <div
        className={cn(
          "rounded-md bg-white overflow-hidden",
          editing && list.length === 0 && "pb-0"
        )}
      >
        <div className="pt-2">
          {!editing ? (
            <button
              type="button"
              className={cn(topActionBtn, "flex items-center justify-center gap-2")}
              onClick={() => setEditing(true)}
            >
              <Plus className="h-4 w-4" />
              Добавить атрибут
            </button>
          ) : (
            <button
              type="button"
              className={cn(topActionBtn, "flex items-center justify-center gap-2")}
              onClick={saveAttribute}
            >
              <Save className="h-4 w-4" />
              Сохранить атрибут
            </button>
          )}
        </div>

        <div className={headerRow}>
          <div className="col-span-4">Название</div>
          <div className={cn("col-span-7 pl-4", cellSep)}>Значение</div>
          <div className={cn("col-span-1 pl-2 text-right", cellSep)}>Действие</div>
        </div>

        {editing && (
          <div className="grid grid-cols-12 gap-x-6 px-4 py-4 border-b border-gray-200 bg-white">
            <div className="col-span-4">
              <Popover open={typeOpen} onOpenChange={setTypeOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 text-sm shadow-sm transition-colors",
                      SELECT_W,
                      controlHover,
                      !attrType ? "text-muted-foreground" : "text-gray-900"
                    )}
                  >
                    <span className="min-w-0 flex-1 truncate">{attrType || ""}</span>
                    <ChevronDown className="h-4 w-4 opacity-60" />
                  </button>
                </PopoverTrigger>

                <PopoverContent
                  align="start"
                  side="bottom"
                  sideOffset={6}
                  collisionPadding={12}
                  className={cn(
                    "p-2",
                    "w-[var(--radix-popover-trigger-width)] max-w-[280px]"
                  )}
                >
                  <div className="space-y-1">
                    {types.map((t) => (
                      <div
                        key={t}
                        className="flex items-center justify-between rounded-md px-2 py-2 hover:bg-muted/50"
                      >
                        <button
                          type="button"
                          className="flex-1 text-left text-sm text-gray-900"
                          onClick={() => {
                            setAttrType(t);
                            setTypeOpen(false);
                          }}
                        >
                          {t}
                        </button>

                        <button
                          type="button"
                          className={cn(
                            "ml-2 inline-flex h-8 w-8 items-center justify-center rounded-md",
                            "border border-transparent text-gray-700",
                            "hover:border-blue-600 hover:text-blue-600 hover:bg-muted/30",
                            "transition-colors"
                          )}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            removeType(t);
                          }}
                          title="Удалить тип"
                        >
                          <Trash2 className="h-4 w-4 opacity-70" />
                        </button>
                      </div>
                    ))}

                    {!creatingType ? (
                      <button
                        type="button"
                        className="mt-1 flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-gray-900 hover:bg-muted/50"
                        onClick={() => {
                          setCreatingType(true);
                          setTypeDraft("");
                        }}
                      >
                        <Plus className="h-4 w-4 opacity-70" />
                        Создать новый тип
                      </button>
                    ) : (
                      <div className="mt-2 rounded-md border p-2">
                        <div className="text-xs text-muted-foreground mb-2">Новый тип</div>
                        <Input
                          value={typeDraft}
                          onChange={(e) => setTypeDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") createType();
                          }}
                          placeholder="Введите название"
                          className={cn("h-10", controlHover)}
                        />
                        <div className="mt-2 flex justify-end gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-8 hover:border-blue-600"
                            onClick={() => {
                              setCreatingType(false);
                              setTypeDraft("");
                            }}
                          >
                            Отмена
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            className="h-8 bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={createType}
                          >
                            Создать
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            <div className="col-span-7">
              <Input
                value={attrValue}
                onChange={(e) => setAttrValue(e.target.value)}
                placeholder=""
                className={cn("h-10", controlHover)}
              />
            </div>

            <div className="col-span-1" />
          </div>
        )}

        {!editing && list.length === 0 ? (
          <div className="flex h-56 flex-col items-center justify-center gap-3 text-muted-foreground bg-white">
            <PackageOpen className="h-10 w-10 opacity-60" />
            <div className="text-sm">Нет данных</div>
          </div>
        ) : list.length === 0 ? null : (
          <div className="bg-white">
            {list.map((a, idx) => (
              <div
                key={`${a.name}-${idx}`}
                className={cn(
                  "grid grid-cols-12 items-center px-4 py-4 text-sm transition-colors",
                  "hover:bg-muted/30",
                  idx !== list.length - 1 && "border-b border-gray-100"
                )}
              >
                <div className="col-span-4 text-gray-900">{a.name}</div>
                <div className={cn("col-span-7 pl-4 text-gray-700", cellSep)}>{a.value}</div>
                <div className={cn("col-span-1 pl-2 text-right", cellSep)}>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeAttribute(idx)}
                    title="Удалить"
                    className={rowDeleteBtn}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showBottomLine ? <div className="h-px bg-gray-200" /> : null}
      </div>
    </div>
  );
}