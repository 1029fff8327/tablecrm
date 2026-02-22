"use client";

import * as React from "react";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { KEYWORD_SUGGESTIONS } from "../options.mock";
import type { NomenclatureFormValues } from "../schema";
import { SearchMultiSelect } from "../controls/search-multi-select";
import { Textarea } from "@/components/ui/textarea";
import type { UseFormReturn } from "react-hook-form";

const controlHover =
  "hover:border-blue-600 focus-visible:border-blue-500 focus-visible:ring-blue-500/20";

const SearchMultiSelectWithClassName =
  SearchMultiSelect as unknown as React.ComponentType<any>;

export function SeoTab(props: {
  form: UseFormReturn<NomenclatureFormValues>;
  canGenerateSeo?: boolean;
  onGenerateSeo?: () => void;
}) {
  const { form } = props;

  return (
    <div className="space-y-4 pt-0">
      <FormField
        control={form.control}
        name="seo_title"
        render={({ field }) => (
          <FormItem>
            <FormLabel>SEO заголовок</FormLabel>
            <FormControl>
              <Input
                className={controlHover}
                placeholder="Заголовок для поисковиков"
                {...field}
                value={field.value ?? ""}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="seo_description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>SEO описание</FormLabel>
            <FormControl>
              <Textarea
                className={controlHover}
                rows={3}
                placeholder="Краткое описание для поисковиков"
                {...field}
                value={(field.value ?? "") as any}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="seo_keywords"
        render={({ field }) => (
          <FormItem>
            <FormLabel>SEO ключевые слова</FormLabel>
            <FormControl>
              <SearchMultiSelectWithClassName
                className={controlHover}
                value={(field.value ?? []) as string[]}
                onChange={(v: string[]) => field.onChange(v)}
                options={KEYWORD_SUGGESTIONS}
                placeholder="Ключевые слова"
                emptyText="Нет данных"
                allowCreate
                side="top"
                maxVisibleItems={5}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}