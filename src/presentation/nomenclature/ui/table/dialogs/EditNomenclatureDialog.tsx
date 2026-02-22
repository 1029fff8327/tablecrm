"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/shared/lib/cn";
import { tabBtn } from "../styles";
import { toast } from "sonner";

import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";
import { NomenclatureForm, type NomenclatureFormValues, type NomenclatureFormTab } from "@/presentation/nomenclature/ui/nomenclature-form";

type EditTab = "main" | "seo" | "fast";

export function EditNomenclatureDialog(props: {
  open: boolean;
  item: Nomenclature | null;
  onClose: () => void;

  onUpdateItem: (item: Nomenclature, patch: Partial<Nomenclature>) => void;

  onSetImageLocal?: (item: Nomenclature, imageDataUrl: string) => void;
}) {
  const { open, item, onClose, onUpdateItem, onSetImageLocal } = props;

  const [submitting, setSubmitting] = React.useState(false);
  const [tab, setTab] = React.useState<EditTab>("main");
  const [localImageUrl, setLocalImageUrl] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    if (!open) return;
    setTab("main");
    setSubmitting(false);
    setLocalImageUrl((item as any)?.imageDataUrl);
  }, [open, item]);

  const initialValues = React.useMemo(() => {
    if (!item) return undefined;

    const v: Partial<NomenclatureFormValues> = {
      name: (item.name ?? "") as any,
      type: (item.type ?? "product") as any,

      description_short: (item.description_short ?? "") as any,
      description_long: (item.description_long ?? "") as any,
      code: (item.code ?? "") as any,

      tags: Array.isArray((item as any).tags) ? (item as any).tags : [],
      manufacturer: (item as any).manufacturer ?? undefined,

      unit: item.unit ?? undefined,
      category: item.category ?? undefined,
      cashback_type: (item.cashback_type ?? "lcard_cashback") as any,

      seo_title: (item.seo_title ?? "") as any,
      seo_description: (item.seo_description ?? "") as any,
      seo_keywords: Array.isArray(item.seo_keywords) ? item.seo_keywords : [],

      global_category_id: (item as any).global_category_id ?? item.global_category_id ?? undefined,

      marketplace_price: item.marketplace_price ?? undefined,
      chatting_percent: item.chatting_percent ?? undefined,

      address: (item.address ?? "") as any,
      latitude: item.latitude ?? undefined,
      longitude: item.longitude ?? undefined,
    };

    return v;
  }, [item]);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
    >
      <DialogContent
        className={cn(
          "max-w-3xl max-h-[90vh] overflow-y-auto",
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        <DialogHeader>
          <DialogTitle>Редактировать номенклатуру</DialogTitle>
          <DialogDescription className="sr-only">
            Редактирование существующей номенклатуры.
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-6 mt-2 px-6">
          <div className="flex items-end gap-2">
            <button type="button" className={tabBtn(tab === "main")} onClick={() => setTab("main")}>
              Основное
              {tab === "main" && (
                <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>

            <button type="button" className={tabBtn(tab === "seo")} onClick={() => setTab("seo")}>
              SEO
              {tab === "seo" && (
                <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>

            <button type="button" className={tabBtn(tab === "fast")} onClick={() => setTab("fast")}>
              Быстро
              {tab === "fast" && (
                <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>
          </div>

          <div className="h-px bg-gray-200/70" />
        </div>

        {item && (
          <div className="space-y-6 pt-5">
            <div className="cc-nomenclature-form">
              <NomenclatureForm
                initialValues={initialValues}
                submitting={submitting}
                submitText="Подтвердить"
                onCancel={onClose}
                onSubmit={async (v) => {
                  setSubmitting(true);
                  try {
                    const { qr_hash, ...rest } = v as any;
                    onUpdateItem(item, rest);
                    toast.success("Изменения сохранены (локально)");
                    onClose();
                  } finally {
                    setSubmitting(false);
                  }
                }}
                activeTab={tab as NomenclatureFormTab}
                showInternalTabs={false}
                showImageUpload={!!onSetImageLocal}
                imageDataUrl={localImageUrl}
                onImageChange={(url) => {
                  setLocalImageUrl(url);
                  onSetImageLocal?.(item, url);
                }}
              />
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}