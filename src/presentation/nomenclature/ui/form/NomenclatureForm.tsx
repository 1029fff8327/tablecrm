"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Button } from "@/components/ui/button";
import { cn } from "@/shared/lib/cn";

import {
  DEFAULTS,
  normalizeInitial,
  schema,
  type NomenclatureFormValues,
} from "./schema";
import type { NomenclatureFormTab } from "./types";

import { MainTab } from "./tabs/MainTab";
import { SeoTab } from "./tabs/SeoTab";
import { FastTab } from "./tabs/FastTab";
import { ImageUploadRow } from "./controls/image-upload-row";

export function NomenclatureForm(props: {
  onSubmit: (v: NomenclatureFormValues) => Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
  initialValues?: Partial<NomenclatureFormValues>;
  submitText?: string;

  activeTab?: NomenclatureFormTab;
  onTabChange?: (t: NomenclatureFormTab) => void;
  showInternalTabs?: boolean;

  showImageUpload?: boolean;
  imageDataUrl?: string;
  onImageChange?: (dataUrl: string) => void;
}) {
  const {
    onSubmit,
    onCancel,
    submitting,
    initialValues,
    submitText = "Подтвердить",
    activeTab,
    onTabChange,
    showInternalTabs = true,

    showImageUpload = false,
    imageDataUrl,
    onImageChange,
  } = props;

  const form = useForm<NomenclatureFormValues>({
    resolver: zodResolver(schema) as any,
    defaultValues: DEFAULTS,
    mode: "onChange",
  });

  React.useEffect(() => {
    const safe = normalizeInitial(initialValues) ?? {};
    const next: NomenclatureFormValues = {
      ...DEFAULTS,
      ...safe,
      tags: (safe.tags ?? []) as string[],
      seo_keywords: (safe.seo_keywords ?? []) as string[],
    };
    form.reset(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(initialValues ?? {})]);

  const [tab, setTab] = React.useState<NomenclatureFormTab>(activeTab ?? "main");

  React.useEffect(() => {
    if (!activeTab) return;
    setTab(activeTab);
  }, [activeTab]);

  const values = form.watch();
  const canGenerateSeo = React.useMemo(
    () => (values.name?.trim()?.length ?? 0) > 0,
    [values.name]
  );

  function generateSeo() {
    if (!canGenerateSeo) return;

    const name = (form.getValues("name") ?? "").trim();
    const short = (form.getValues("description_short") ?? "").trim();

    form.setValue("seo_title", name);
    form.setValue(
      "seo_description",
      short ? short : `Купить ${name} по выгодной цене. Быстрая доставка.`
    );

    const autoKeywords = [
      ...new Set([name, ...name.split(" "), "купить", "цена"].filter((x) => x.length > 2)),
    ].slice(0, 8);

    form.setValue("seo_keywords", autoKeywords);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(async (v: NomenclatureFormValues) => onSubmit(v))}
        className="space-y-4"
      >
        <Tabs
          value={tab}
          onValueChange={(v) => {
            const next = (v as NomenclatureFormTab) ?? "main";
            setTab(next);
            onTabChange?.(next);
          }}
        >
          {showInternalTabs && (
            <TabsList className="bg-transparent p-0">
              <TabsTrigger value="main" className="data-[state=active]:underline">
                Основное
              </TabsTrigger>
              <TabsTrigger value="seo" className="data-[state=active]:underline">
                SEO
              </TabsTrigger>
              <TabsTrigger value="fast" className="data-[state=active]:underline">
                Быстро
              </TabsTrigger>
            </TabsList>
          )}

          <TabsContent value="main" className="mt-1 pt-0">
            <MainTab form={form} />
          </TabsContent>

          <TabsContent value="seo" className="mt-1 pt-0">
            <SeoTab
              form={form}
              canGenerateSeo={canGenerateSeo}
              onGenerateSeo={generateSeo}
            />
          </TabsContent>

          <TabsContent value="fast" className="mt-1 pt-0">
            <FastTab form={form} />
          </TabsContent>
        </Tabs>

        {showImageUpload && onImageChange ? (
          <div className="flex flex-col gap-4 pt-2 md:flex-row md:justify-between md:gap-6 md:min-h-[150px]">
            <div className="md:self-start">
              <ImageUploadRow value={imageDataUrl} onChange={onImageChange} />
            </div>

            <div className="flex justify-end gap-2 md:self-end">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="font-normal"
              >
                Отмена
              </Button>

              <Button
                type="submit"
                disabled={submitting}
                className={cn("bg-blue-600 hover:bg-blue-700 text-white font-normal")}
              >
                {submitText}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              Отмена
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitText}
            </Button>
          </div>
        )}
      </form>
    </Form>
  );
}