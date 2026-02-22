"use client";

import {
  CATEGORY_OPTIONS,
  GLOBAL_CATEGORY_TREE,
} from "@/presentation/nomenclature/ui/page/options.mock";
import { ChevronDown, Search, Trash2 } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import React, { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  blueHoverFocus,
  blueHoverFocusWrap,
} from "@/presentation/nomenclature/ui/page/styles";
import { clamp, isNumeric, roundToStep } from "@/shared/lib/number";

import { AppShell } from "@/components/layout/app-shell";
import { AutocompleteSelect } from "@/presentation/nomenclature/ui/page/components/autocomplete-select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CreateNomenclatureDialog } from "@/presentation/nomenclature/ui/create-nomenclature-dialog";
import { GlobalCategoryAutocomplete } from "@/presentation/nomenclature/ui/page/components/global-category-autocomplete";
import { Input } from "@/components/ui/input";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity"; // ✅ добавили тип
import { NomenclatureTable } from "@/presentation/nomenclature/ui/nomenclature-table";
import { PageSizeSelect } from "@/presentation/nomenclature/ui/page/components/page-size-select";
import { PaginationBar } from "@/presentation/nomenclature/ui/page/components/pagination-bar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/shared/lib/cn";
import { useNomenclature } from "@/presentation/nomenclature/hooks/use-nomenclature";

type FiltersDraft = {
  name: string;
  description: string;
  categoryId?: number;
  globalCategoryId?: number;
  platformPercent: string;
  onlyWithPhoto: boolean;
  type: "all" | "product" | "service";
};

const defaultDraft: FiltersDraft = {
  name: "",
  description: "",
  categoryId: undefined,
  globalCategoryId: undefined,
  platformPercent: "",
  onlyWithPhoto: false,
  type: "all",
};

export default function NomenclaturePage() {
  const { items, loading, create, removeByTarget, updateByTarget, setImageLocal } =
    useNomenclature();

  const [filtersOpen, setFiltersOpen] = useState(true);
  const [draft, setDraft] = useState<FiltersDraft>(defaultDraft);
  const [applied, setApplied] = useState<FiltersDraft>(defaultDraft);

  const [sortBy, setSortBy] = useState<"name_asc" | "name_desc" | "type">("name_asc");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const labelCls = "mb-1 text-[13px] text-slate-700";
  const labelInlineCls = "text-[13px] text-slate-700";

  const activeFiltersCount = useMemo(() => {
    let c = 0;
    if (applied.name.trim()) c++;
    if (applied.description.trim()) c++;
    if (applied.categoryId != null) c++;
    if (applied.globalCategoryId != null) c++;
    if (applied.platformPercent.trim()) c++;
    if (applied.onlyWithPhoto) c++;
    if (applied.type !== "all") c++;
    return c;
  }, [applied]);

  const filtered = useMemo(() => {
    let list = [...items];

    const qName = applied.name.trim().toLowerCase();
    const qDesc = applied.description.trim().toLowerCase();

    if (qName)
      list = list.filter((x) => (x.name ?? "").toLowerCase().includes(qName));

    if (qDesc) {
      list = list.filter((x) =>
        ((x.description_short ?? x.description_long ?? "") as string)
          .toLowerCase()
          .includes(qDesc)
      );
    }

    if (applied.type !== "all") list = list.filter((x) => x.type === applied.type);

    if (applied.categoryId != null) {
      list = list.filter(
        (x) => typeof x.category === "number" && x.category === applied.categoryId
      );
    }

    if (applied.globalCategoryId != null) {
      list = list.filter((x) => {
        const v = (x as any).global_category_id ?? x.global_category_id;
        return typeof v === "number" && v === applied.globalCategoryId;
      });
    }

    if (applied.platformPercent.trim() && isNumeric(applied.platformPercent)) {
      const p = Number(applied.platformPercent);
      list = list.filter(
        (x) => typeof x.chatting_percent === "number" && x.chatting_percent === p
      );
    }

    if (applied.onlyWithPhoto)
      list = list.filter((x) => Boolean((x as any).imageDataUrl));

    if (sortBy === "name_asc")
      list.sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "", "ru"));
    else if (sortBy === "name_desc")
      list.sort((a, b) => (b.name ?? "").localeCompare(a.name ?? "", "ru"));
    else if (sortBy === "type")
      list.sort((a, b) => (a.type ?? "").localeCompare(b.type ?? "", "ru"));

    return list;
  }, [items, applied, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = clamp(page, 1, totalPages);

  React.useEffect(() => {
    setPage((p) => clamp(p, 1, totalPages));
  }, [totalPages]);

  const paged = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  function applySearch() {
    setApplied(draft);
    setPage(1);
  }

  function clearFilters() {
    setDraft(defaultDraft);
    setApplied(defaultDraft);
    setPage(1);
  }

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <CreateNomenclatureDialog
          onCreate={async (v) => {
            const payload = {
              name: v.name,
              type: v.type,
              description_short: v.description_short,
              description_long: v.description_long,
              code: v.code,

              tags: (v as any).tags ?? [],
              manufacturer: (v as any).manufacturer ?? undefined,

              unit: v.unit,
              category: v.category,
              cashback_type: v.cashback_type,
              seo_title: v.seo_title,
              seo_description: v.seo_description,
              seo_keywords: v.seo_keywords,
              global_category_id: v.global_category_id,
              marketplace_price: v.marketplace_price,
              chatting_percent:
                typeof v.chatting_percent === "number"
                  ? clamp(roundToStep(v.chatting_percent, 4), 4, 100)
                  : undefined,
              address: v.address,
              latitude: v.latitude,
              longitude: v.longitude,
            };

            return create(payload as any);
          }}
        />

        <div className="flex items-center gap-2">
          <span className={labelInlineCls}>Сортировка:</span>

          <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
            <SelectTrigger className={cn("h-9 w-[200px]", blueHoverFocus)}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name_asc">Имя (А → Я)</SelectItem>
              <SelectItem value="name_desc">Имя (Я → А)</SelectItem>
              <SelectItem value="type">Тип</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mb-4 rounded-md border bg-white">
        <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
          <CollapsibleTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-2 rounded-md px-4 py-3 text-left text-sm font-medium hover:bg-muted/30"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  filtersOpen ? "rotate-0" : "-rotate-90"
                }`}
              />
              <span>Фильтры поиска товаров</span>

              {activeFiltersCount > 0 && (
                <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </CollapsibleTrigger>

          <CollapsibleContent className="px-4 pb-4">
            <Separator className="mb-4" />

            <div className="flex flex-wrap items-end gap-4">
              <div className="w-[180px]">
                <div className={labelCls}>Название:</div>
                <Input
                  className={cn("h-9", blueHoverFocus)}
                  placeholder="название"
                  value={draft.name}
                  onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                />
              </div>

              <div className="w-[180px]">
                <div className={labelCls}>Описание:</div>
                <Input
                  className={cn("h-9", blueHoverFocus)}
                  placeholder="описание"
                  value={draft.description}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, description: e.target.value }))
                  }
                />
              </div>

              <div className="w-[220px]">
                <div className={labelCls}>Категория товара:</div>
                <AutocompleteSelect<number>
                  value={draft.categoryId}
                  onChange={(v) => setDraft((p) => ({ ...p, categoryId: v }))}
                  options={CATEGORY_OPTIONS}
                  placeholder="Категория товара"
                  emptyText="Нет данных"
                />
              </div>

              <div className="w-[280px]">
                <div className={labelCls}>Глобальная категория:</div>
                <GlobalCategoryAutocomplete
                  value={draft.globalCategoryId}
                  onChange={(v) => setDraft((p) => ({ ...p, globalCategoryId: v }))}
                  placeholder="Выберите глобальную категорию"
                  tree={GLOBAL_CATEGORY_TREE}
                />
              </div>

              <div className="w-[180px]">
                <div className={labelCls}>Тип:</div>
                <Select
                  value={draft.type}
                  onValueChange={(v: any) => setDraft((p) => ({ ...p, type: v }))}
                >
                  <SelectTrigger className={cn("h-9", blueHoverFocus)}>
                    <SelectValue placeholder="Выберите тип" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все</SelectItem>
                    <SelectItem value="product">Товар</SelectItem>
                    <SelectItem value="service">Услуга</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="group flex items-center gap-2 pb-1">
                <Checkbox
                  id="onlyWithPhoto"
                  checked={draft.onlyWithPhoto}
                  onCheckedChange={(v: any) =>
                    setDraft((p) => ({ ...p, onlyWithPhoto: Boolean(v) }))
                  }
                  className={cn(
                    "h-4 w-4 rounded-[4px] bg-white shadow-none",
                    "border border-slate-300 transition-colors",
                    "group-hover:border-blue-600 hover:border-blue-600",
                    "data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white",
                    "focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  )}
                />
                <label
                  htmlFor="onlyWithPhoto"
                  className="cursor-pointer select-none text-sm text-muted-foreground"
                >
                  Только с фото
                </label>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-end gap-4">
              <div className="w-[220px]">
                <div className={labelCls}>Комиссия платформы:</div>

                <div
                  className={cn(
                    "flex h-9 w-full overflow-hidden rounded-md border bg-white",
                    blueHoverFocusWrap
                  )}
                >
                  <Input
                    type="number"
                    min={4}
                    max={100}
                    step={1}
                    placeholder="4–100"
                    value={draft.platformPercent}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, platformPercent: e.target.value }))
                    }
                    className={cn(
                      "h-9 flex-1 rounded-none border-0 bg-transparent",
                      "focus-visible:ring-0 focus-visible:ring-offset-0"
                    )}
                  />

                  <div className="flex h-9 w-12 items-center justify-center border-l bg-muted/30 text-sm text-muted-foreground">
                    %
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="h-9 border-red-500 font-normal text-red-500 hover:bg-red-50"
                  onClick={clearFilters}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Очистить
                </Button>

                <Button
                  variant="outline"
                  className={cn(
                    "h-9 bg-white font-normal text-slate-900",
                    "hover:bg-white hover:text-blue-600 hover:border-blue-600",
                    "focus-visible:ring-2 focus-visible:ring-blue-600/25 focus-visible:border-blue-600"
                  )}
                  onClick={applySearch}
                >
                  <Search className="mr-2 h-4 w-4" />
                  Поиск
                </Button>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {loading ? (
        <div className="rounded-md border bg-white p-6 text-muted-foreground">
          Загрузка...
        </div>
      ) : (
        <>
          <div className="rounded-md border bg-white">
            <NomenclatureTable
              items={paged}
              allItems={items}
              onDeleteItem={(it: Nomenclature) => removeByTarget(it)}
              onUpdateItem={(it: Nomenclature, patch: Partial<Nomenclature>) =>
                updateByTarget(it, patch)
              }
              onSetImageLocal={setImageLocal}
            />
          </div>

          <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-end">
            <PaginationBar
              page={safePage}
              totalPages={totalPages}
              onChange={(p) => setPage(p)}
            />

            <PageSizeSelect
              value={pageSize}
              options={[10, 20, 50, 100]}
              onChange={(v) => {
                setPageSize(v);
                setPage(1);
              }}
            />
          </div>
        </>
      )}
    </AppShell>
  );
}