"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { stableKey } from "../utils";

export function BarcodeManager(props: {
  item: Nomenclature;
  barcodesByKey: Record<string, string[]>;
  setBarcodesByKey: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
}) {
  const { item, barcodesByKey, setBarcodesByKey } = props;

  const k = stableKey(item);
  const [value, setValue] = React.useState("");
  const list = barcodesByKey[k] ?? [];

  const inputBlueFocus = cn(
    "transition-colors",
    "hover:border-blue-400",
    "focus-visible:border-blue-500",
    "focus-visible:ring-2 focus-visible:ring-blue-500/20",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-white"
  );

  function add() {
    const v = value.trim();
    if (!v) return;
    if (list.includes(v)) return;
    setBarcodesByKey((prev) => ({ ...prev, [k]: [...list, v] }));
    setValue("");
  }

  function remove(v: string) {
    setBarcodesByKey((prev) => ({
      ...prev,
      [k]: (prev[k] ?? []).filter((x) => x !== v),
    }));
  }

  return (
    <div className="space-y-3">
      <div className="text-sm text-muted-foreground">
        Номенклатура: <span className="font-medium text-foreground">{item.name}</span>
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="Введите штрих-код"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={inputBlueFocus} // ✅ синяя обводка
        />

        {/* ✅ синяя кнопка */}
        <Button
          onClick={add}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Добавить
        </Button>
      </div>

      <div className="space-y-2">
        {list.length === 0
          ? null
          : list.map((x) => (
              <div
                key={x}
                className="flex items-center justify-between rounded-md border px-3 py-2"
              >
                <div className="text-sm">{x}</div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(x)}
                  title="Удалить"
                  className="group hover:bg-blue-50"
                >
                  <X className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-blue-600" />
                </Button>
              </div>
            ))}
      </div>
    </div>
  );
}