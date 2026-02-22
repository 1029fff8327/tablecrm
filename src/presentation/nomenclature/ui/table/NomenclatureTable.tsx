"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as React from "react";

import {
  AlertTriangle,
  Barcode,
  Layers,
  MoreHorizontal,
  Pencil,
  Plus,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { bodyCell, headCell, imageButtonClass } from "./styles";
import { rowKey, stableKey, typeLabel } from "./utils";

import { AttributesManager } from "./managers/AttributesManager";
import { BarcodeManager } from "./managers/BarcodeManager";
import { Button } from "@/components/ui/button";
import { EditNomenclatureDialog } from "./dialogs/EditNomenclatureDialog";
import { GroupsManager } from "./managers/GroupsManager";
import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { cn } from "@/shared/lib/cn";

export function NomenclatureTable(props: {
  items: Nomenclature[];
  allItems?: Nomenclature[];

  onDeleteItem: (item: Nomenclature) => void;
  onUpdateItem: (item: Nomenclature, patch: Partial<Nomenclature>) => void;
  onSetImageLocal?: (item: Nomenclature, imageDataUrl: string) => void;
}) {
  const { items, allItems, onDeleteItem, onUpdateItem, onSetImageLocal } = props;

  const fileRef = React.useRef<HTMLInputElement | null>(null);
  const pendingItemRef = React.useRef<Nomenclature | null>(null);

  function openImagePicker(item: Nomenclature) {
    if (!onSetImageLocal) return;
    pendingItemRef.current = item;
    fileRef.current?.click();
  }

  function handlePick(file: File | null) {
    if (!file) return;
    const item = pendingItemRef.current;
    if (!item) return;

    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result ?? "");
      if (!url) return;
      onSetImageLocal?.(item, url);
    };
    reader.readAsDataURL(file);
  }

  const [editItem, setEditItem] = React.useState<Nomenclature | null>(null);
  const [deleteKeyOpen, setDeleteKeyOpen] = React.useState<string | null>(null);

  const [barcodeItem, setBarcodeItem] = React.useState<Nomenclature | null>(null);
  const [groupItem, setGroupItem] = React.useState<Nomenclature | null>(null);
  const [attrItem, setAttrItem] = React.useState<Nomenclature | null>(null);

  const [barcodesByKey, setBarcodesByKey] = React.useState<Record<string, string[]>>(
    {}
  );

  const [groups, setGroups] = React.useState<{ id: string; name: string }[]>([
    { id: "g1", name: "Тест" },
    { id: "g2", name: "Товар" },
    { id: "g3", name: "Z" },
  ]);

  const [selectedGroupId, setSelectedGroupId] = React.useState<string>("g1");
  const [groupItems, setGroupItems] = React.useState<
    Record<string, { itemKey: string; main?: boolean }[]>
  >({});

  const [attrsByKey, setAttrsByKey] = React.useState<
    Record<string, { name: string; value: string }[]>
  >({});

  const actionBtnClass = cn(
    "h-10 w-10 rounded-none border border-transparent",
    "text-gray-700",
    "hover:border-blue-600 hover:bg-muted/30 hover:text-blue-600",
    "focus-visible:border-blue-600 focus-visible:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-0",
    "transition-colors"
  );

  // ✅ стиль квадратных кнопок в троеточии (иконка + бордер синие на hover)
  const dotItemClass = cn(
    "h-11 w-11 p-0 grid place-items-center rounded-lg border bg-white shadow-sm transition-colors",
    "border-gray-200 text-gray-700",
    "data-[highlighted]:bg-blue-50 data-[highlighted]:border-blue-600 data-[highlighted]:text-blue-600"
  );

  return (
    <div className="rounded-md border bg-white overflow-hidden">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handlePick(e.target.files?.[0] ?? null)}
      />

      <EditNomenclatureDialog
        open={!!editItem}
        item={editItem}
        onClose={() => setEditItem(null)}
        onUpdateItem={onUpdateItem}
        onSetImageLocal={onSetImageLocal}
      />

      <Dialog open={!!barcodeItem} onOpenChange={(o) => !o && setBarcodeItem(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Управление штрих-кодами</DialogTitle>
            <DialogDescription className="sr-only">
              Добавление и удаление штрих-кодов (UI).
            </DialogDescription>
          </DialogHeader>

          {barcodeItem && (
            <BarcodeManager
              item={barcodeItem}
              barcodesByKey={barcodesByKey}
              setBarcodesByKey={setBarcodesByKey}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!groupItem} onOpenChange={(o) => !o && setGroupItem(null)}>
        <DialogContent className="max-w-6xl">
          <DialogHeader>
            <DialogTitle>Управление группами номенклатур</DialogTitle>
            <DialogDescription className="sr-only">
              Создание групп и выбор номенклатуры в группу (UI).
            </DialogDescription>
          </DialogHeader>

          {groupItem && (
            <GroupsManager
              allItems={allItems ?? items}
              barcodesByKey={barcodesByKey}
              groups={groups}
              setGroups={setGroups}
              selectedGroupId={selectedGroupId}
              setSelectedGroupId={setSelectedGroupId}
              groupItems={groupItems}
              setGroupItems={setGroupItems}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!attrItem} onOpenChange={(o) => !o && setAttrItem(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Управление атрибутами номенклатуры</DialogTitle>
            <DialogDescription className="sr-only">
              Управление атрибутами (UI).
            </DialogDescription>
          </DialogHeader>

          {attrItem && (
            <AttributesManager
              item={attrItem}
              attrsByKey={attrsByKey}
              setAttrsByKey={setAttrsByKey}
            />
          )}
        </DialogContent>
      </Dialog>

      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-gray-200">
            <TableHead className={cn(headCell(), "w-[150px]")}>Изображение</TableHead>
            <TableHead className={cn(headCell(), "w-[180px]")}>Тип</TableHead>
            <TableHead className={headCell()}>Имя</TableHead>
            <TableHead className={headCell()}>Описание</TableHead>
            <TableHead className={cn(headCell(true), "w-[200px] text-right")}>
              Действие
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.map((it, idx) => {
            const delKey = stableKey(it);
            const delOpen = deleteKeyOpen === delKey;

            return (
              <TableRow
                key={rowKey(it, idx)}
                className={cn(
                  "border-b border-gray-200 transition-colors",
                  "hover:bg-muted/30"
                )}
              >
                <TableCell className={cn(bodyCell(), "w-[150px]")}>
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => openImagePicker(it)}
                      className={imageButtonClass(!!(it as any).imageDataUrl)}
                      title={(it as any).imageDataUrl ? "Изменить фото" : "Добавить фото"}
                    >
                      {(it as any).imageDataUrl ? (
                        <img
                          src={(it as any).imageDataUrl}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Plus className="h-5 w-5" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </TableCell>

                <TableCell className={cn(bodyCell(), "w-[180px]")}>
                  {typeLabel(it.type)}
                </TableCell>

                <TableCell className={cn(bodyCell(), "font-normal")}>{it.name}</TableCell>

                <TableCell className={bodyCell()}>
                  {it.description_short ?? it.description_long ?? "—"}
                </TableCell>

                <TableCell className={cn(bodyCell(true), "text-right")}>
                  <div className="inline-flex items-center overflow-hidden rounded-md border bg-white">
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(actionBtnClass, "border-r")}
                      onClick={() => setEditItem(it)}
                      title="Редактировать"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>

                    <Popover
                      open={delOpen}
                      onOpenChange={(o) => setDeleteKeyOpen(o ? delKey : null)}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={cn(actionBtnClass, "border-r")}
                          title="Удалить"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>

                      <PopoverContent
                        side="top"
                        align="center"
                        sideOffset={10}
                        className={cn(
                          "relative w-[248px] p-3",
                          "rounded-lg border bg-white shadow-lg"
                        )}
                      >
                        <PopoverPrimitive.Arrow asChild>
                          <svg
                            width="18"
                            height="9"
                            viewBox="0 0 18 9"
                            className="pointer-events-none block text-gray-200"
                          >
                            <path
                              d="M0 0 L9 9 L18 0"
                              fill="white"
                              stroke="currentColor"
                              strokeWidth="1"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </PopoverPrimitive.Arrow>

                        <div className="flex items-start gap-2">
                          <AlertTriangle className="mt-0.5 h-4 w-4 text-yellow-500" />
                          <div className="text-sm font-medium">Подтвердите удаление</div>
                        </div>

                        <div className="mt-3 flex justify-end gap-2">
                          {/* ✅ Отмена — на hover становится синей */}
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className={cn(
                              "h-8 px-3 font-medium",
                              "border-gray-200 text-gray-700 bg-white",
                              "hover:bg-blue-600 hover:border-blue-600 hover:text-white",
                              "focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-0"
                            )}
                            onClick={() => setDeleteKeyOpen(null)}
                          >
                            Отмена
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            className={cn(
                              "h-8 px-3 font-semibold",
                              "bg-blue-600 hover:bg-blue-700 text-white"
                            )}
                            onClick={() => {
                              onDeleteItem(it);
                              setDeleteKeyOpen(null);
                            }}
                          >
                            OK
                          </Button>
                        </div>
                      </PopoverContent>
                    </Popover>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={actionBtnClass}
                          title="Ещё"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        side="bottom"
                        align="center"
                        sideOffset={8}
                        className={cn(
                          "min-w-0 w-[80px] p-2",
                          "rounded-2xl border bg-white shadow-lg"
                        )}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <DropdownMenuItem
                            className={dotItemClass}
                            onSelect={() => setBarcodeItem(it)}
                            title="Управление штрих-кодами"
                          >
                            <Barcode className="h-4 w-4" />
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className={dotItemClass}
                            onSelect={() => setGroupItem(it)}
                            title="Группировать номенклатуру"
                          >
                            <Layers className="h-4 w-4" />
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className={dotItemClass}
                            onSelect={() => setAttrItem(it)}
                            title="Управление атрибутами"
                          >
                            <SlidersHorizontal className="h-4 w-4" />
                          </DropdownMenuItem>
                        </div>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}

          {items.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
                Пока нет номенклатуры. Нажми “Добавить номенклатуру”.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default NomenclatureTable;