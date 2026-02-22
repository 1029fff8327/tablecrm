"use client";

import * as React from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function stableKey(it: Nomenclature) {
  return String(it.id ?? it.name ?? "local");
}

function unitLabel(unit?: number) {
  if (unit === 116) return "шт";
  return unit != null ? String(unit) : "—";
}

function buildVisiblePages(current: number, total: number) {
  const max = 5;
  if (total <= max) return Array.from({ length: total }, (_, i) => i + 1);

  let start = current - 2;
  start = clamp(start, 1, total - (max - 1));
  const end = start + (max - 1);

  const pages: number[] = [];
  for (let p = start; p <= end; p++) pages.push(p);
  return pages;
}

export function NomenclaturePickerDialog(props: {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  items: Nomenclature[];
  barcodesByKey?: Record<string, string[]>;
  initialQuery?: string;

  onConfirm: (selected: Nomenclature[]) => void;
}) {
  const { open, onOpenChange, items, barcodesByKey, initialQuery, onConfirm } =
    props;

  const [query, setQuery] = React.useState(initialQuery ?? "");
  const [selectedKeys, setSelectedKeys] = React.useState<Record<string, boolean>>(
    {}
  );

  const [page, setPage] = React.useState(1);
  const pageSize = 10;

  React.useEffect(() => {
    if (!open) return;
    setQuery(initialQuery ?? "");
    setSelectedKeys({});
    setPage(1);
  }, [open, initialQuery]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((x) => (x.name ?? "").toLowerCase().includes(q));
  }, [items, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = clamp(page, 1, totalPages);

  const paged = React.useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const visiblePages = React.useMemo(
    () => buildVisiblePages(safePage, totalPages),
    [safePage, totalPages]
  );

  function toggleSelect(it: Nomenclature) {
    const k = stableKey(it);
    setSelectedKeys((prev) => ({ ...prev, [k]: !prev[k] }));
  }

  function confirm() {
    const selected: Nomenclature[] = [];
    for (const it of filtered) {
      const k = stableKey(it);
      if (selectedKeys[k]) selected.push(it);
    }
    onConfirm(selected);
    onOpenChange(false);
  }

  const canPrev = safePage > 1;
  const canNext = safePage < totalPages;

  const blueBtn =
    "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-200";
  const blueBtnSoft =
    "bg-blue-50 text-blue-700 border border-blue-600 hover:bg-blue-100";

  // ✅ Отмена: на hover синяя обводка
  const cancelBtn = [
    "border bg-white text-slate-600 font-normal",
    "border-slate-200",
    "hover:border-blue-600 hover:bg-white hover:text-slate-700",
    "focus-visible:ring-2 focus-visible:ring-blue-200 focus-visible:border-blue-600",
    "transition-colors",
  ].join(" ");

  const pagerBase =
    "h-9 w-9 p-0 rounded-md text-sm font-medium transition-colors";
  const pagerInactive =
    "text-slate-700 hover:bg-slate-100 hover:text-slate-900";
  const pagerActive =
    "border border-blue-600 text-blue-600 bg-white hover:bg-white";
  const pagerArrow =
    "text-slate-600 hover:bg-slate-100 hover:text-slate-900";

  const W_NAME = "w-[360px]";
  const W_PRICE = "w-[160px]";
  const W_STOCK = "w-[160px]";
  const W_UNIT = "w-[135px]";
  const W_BC = "w-[250px]";
  const W_ACT = "w-[180px]";

  const HEADER_H = "h-[58px]";
  const ROW_H = "h-[116px]";

  const headerDivider =
    "relative after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:h-5 after:w-px after:bg-slate-200/80";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl">
        <DialogHeader>
          <DialogTitle className="text-slate-900 font-semibold">
            Выбор номенклатуры
          </DialogTitle>
          <DialogDescription className="sr-only">
            Выберите одну или несколько позиций номенклатуры.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Поиск по наименованию..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={[
              "h-11 px-4",
              "bg-white border-slate-200",
              "placeholder:text-slate-400",
              "hover:border-blue-300",
              "focus-visible:ring-2 focus-visible:ring-blue-200 focus-visible:border-blue-500",
            ].join(" ")}
          />

          <div className="bg-white border-y border-slate-200">
            <div className="w-full overflow-x-auto">
              <Table className="min-w-[1080px]">
                <TableHeader>
                  <TableRow className={`${HEADER_H} bg-slate-50`}>
                    <TableHead
                      className={[
                        "px-4 text-slate-900 font-semibold",
                        W_NAME,
                        headerDivider,
                      ].join(" ")}
                    >
                      Наименование
                    </TableHead>

                    <TableHead
                      className={[
                        "px-4 text-slate-900 font-semibold",
                        W_PRICE,
                        headerDivider,
                      ].join(" ")}
                    >
                      Цены
                    </TableHead>

                    <TableHead
                      className={[
                        "px-4 text-slate-900 font-semibold",
                        W_STOCK,
                        headerDivider,
                      ].join(" ")}
                    >
                      Остатки
                    </TableHead>

                    <TableHead
                      className={[
                        "px-4 text-slate-900 font-semibold",
                        W_UNIT,
                        headerDivider,
                      ].join(" ")}
                    >
                      Единица
                    </TableHead>

                    <TableHead
                      className={[
                        "px-4 text-slate-900 font-semibold",
                        W_BC,
                        headerDivider,
                      ].join(" ")}
                    >
                      ШК
                    </TableHead>

                    <TableHead
                      className={[
                        "px-4 text-right text-slate-900 font-semibold",
                        W_ACT,
                      ].join(" ")}
                    >
                      Действие
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {paged.map((it) => {
                    const k = stableKey(it);
                    const isSelected = !!selectedKeys[k];

                    const list = barcodesByKey?.[k] ?? [];
                    const bc = list[0];

                    return (
                      <TableRow key={k} className={ROW_H}>
                        <TableCell className="px-4 py-6">
                          {it.name ?? "—"}
                        </TableCell>

                        <TableCell className="px-4 py-6 text-slate-500">
                          {typeof it.marketplace_price === "number"
                            ? `${it.marketplace_price} ₽`
                            : "—"}
                        </TableCell>

                        <TableCell className="px-4 py-6 text-slate-500">—</TableCell>

                        <TableCell className="px-4 py-6 text-slate-500">
                          {unitLabel(it.unit)}
                        </TableCell>

                        <TableCell className="px-4 py-6">
                          {bc ? (
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="secondary" className="text-slate-700">
                                {bc}
                              </Badge>
                              {list.length > 1 && (
                                <span className="text-xs text-slate-500">
                                  +{list.length - 1}
                                </span>
                              )}
                            </div>
                          ) : (
                            <Badge
                              variant="outline"
                              className="bg-red-50 text-red-500 border-red-200"
                            >
                              нет штрихкода
                            </Badge>
                          )}
                        </TableCell>

                        <TableCell className="px-4 py-6 text-right">
                          <Button
                            className={[
                              "h-9 px-4 min-w-[92px]",
                              isSelected ? blueBtnSoft : blueBtn,
                            ].join(" ")}
                            onClick={() => toggleSelect(it)}
                          >
                            {isSelected ? "Выбрано" : "Выбрать"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  {paged.length === 0 && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="py-10 text-center text-slate-500"
                      >
                        Ничего не найдено
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                disabled={!canPrev}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className={[
                  pagerBase,
                  pagerArrow,
                  !canPrev ? "opacity-40" : "",
                ].join(" ")}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex items-center gap-2">
                {visiblePages.map((p) => {
                  const active = p === safePage;
                  return (
                    <Button
                      key={p}
                      variant="ghost"
                      onClick={() => setPage(p)}
                      className={[
                        pagerBase,
                        active ? pagerActive : pagerInactive,
                      ].join(" ")}
                    >
                      {p}
                    </Button>
                  );
                })}
              </div>

              <Button
                variant="ghost"
                size="icon"
                disabled={!canNext}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className={[
                  pagerBase,
                  pagerArrow,
                  !canNext ? "opacity-40" : "",
                ].join(" ")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className={cancelBtn}
              >
                Отмена
              </Button>

              <Button className={blueBtn} onClick={confirm}>
                OK
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}