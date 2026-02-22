"use client";

import * as React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  NomenclatureForm,
  NomenclatureFormTab,
  NomenclatureFormValues,
} from "./nomenclature-form";

import { Button } from "@/components/ui/button";
import { useState } from "react";

function cn(...a: Array<string | undefined | null | false>) {
  return a.filter(Boolean).join(" ");
}

const tabBtn = (active: boolean) =>
  cn(
    "relative -mb-[1px] px-4 py-3 text-sm transition-colors",
    active
      ? "text-blue-600 font-medium"
      : "text-gray-700 font-normal hover:text-blue-500",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
  );

export function CreateNomenclatureDialog(props: {
  onCreate: (v: NomenclatureFormValues) => Promise<{ ok: boolean }>;
}) {
  const { onCreate } = props;

  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [tab, setTab] = useState<NomenclatureFormTab>("main");

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) {
          setSubmitting(false);
          setTab("main");
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          className="bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 focus-visible:ring-blue-500/30"
        >
          + Добавить номенклатуру
        </Button>
      </DialogTrigger>

      <DialogContent
        className={cn(
          "max-w-3xl max-h-[90vh] overflow-y-auto",
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        )}
      >
        <DialogHeader>
          <DialogTitle>Добавить номенклатуру</DialogTitle>
          <DialogDescription className="sr-only">
            Создание новой номенклатуры.
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-6 mt-2 px-6">
          <div className="flex items-end gap-2">
            <button
              type="button"
              className={tabBtn(tab === "main")}
              onClick={() => setTab("main")}
            >
              Основное
              {tab === "main" && (
                <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>

            <button
              type="button"
              className={tabBtn(tab === "seo")}
              onClick={() => setTab("seo")}
            >
              SEO
              {tab === "seo" && (
                <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>

            <button
              type="button"
              className={tabBtn(tab === "fast")}
              onClick={() => setTab("fast")}
            >
              Быстро
              {tab === "fast" && (
                <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-blue-600" />
              )}
            </button>
          </div>

          <div className="h-px bg-gray-200/70" />
        </div>

        <div>
          <NomenclatureForm
            submitting={submitting}
            onCancel={() => setOpen(false)}
            onSubmit={async (v) => {
              setSubmitting(true);
              try {
                const res = await onCreate(v);
                if (res.ok) setOpen(false);
              } finally {
                setSubmitting(false);
              }
            }}
            activeTab={tab}
            showInternalTabs={false}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}