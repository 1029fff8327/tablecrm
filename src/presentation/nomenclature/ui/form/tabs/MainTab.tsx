"use client";

import * as React from "react";

import {
  CATEGORY_OPTIONS,
  MANUFACTURER_OPTIONS,
  TAG_SUGGESTIONS,
  TYPE_OPTIONS,
  UNIT_OPTIONS,
} from "../options.mock";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import type { NomenclatureFormValues } from "../schema";
import { SearchMultiSelect } from "../controls/search-multi-select";
import { SearchSelect } from "../controls/search-select";
import { Textarea } from "@/components/ui/textarea";
import type { UseFormReturn } from "react-hook-form";

const controlHover =
  "hover:border-blue-600 focus-visible:border-blue-500 focus-visible:ring-blue-500/20";

const SearchSelectWithClassName = SearchSelect as unknown as React.ComponentType<any>;
const SearchMultiSelectWithClassName =
  SearchMultiSelect as unknown as React.ComponentType<any>;

export function MainTab(props: { form: UseFormReturn<NomenclatureFormValues> }) {
  const { form } = props;

  return (
    <div className="space-y-4 pt-0">
      <FormField
        control={form.control}
        name="name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Имя <span className="text-red-500">*</span>
            </FormLabel>
            <FormControl>
              <Input
                className={controlHover}
                placeholder="Введите название"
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
        name="type"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Тип</FormLabel>
            <FormControl>
              <Select value={field.value ?? "product"} onValueChange={field.onChange}>
                <SelectTrigger className={controlHover}>
                  <SelectValue placeholder="Выберите тип" />
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="tags"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Теги</FormLabel>
            <FormControl>
              <SearchMultiSelectWithClassName
                className={controlHover}
                value={(field.value ?? []) as string[]}
                onChange={(v: string[]) => field.onChange(v)}
                options={TAG_SUGGESTIONS}
                placeholder="Теги"
                emptyText="Нет данных"
                allowCreate
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="description_short"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Краткое описание</FormLabel>
            <FormControl>
              <Textarea
                className={controlHover}
                rows={3}
                placeholder="Кратко о товаре"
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
        name="description_long"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Длинное описание</FormLabel>
            <FormControl>
              <Textarea
                className={controlHover}
                rows={5}
                placeholder="Подробное описание"
                {...field}
                value={(field.value ?? "") as any}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Код</FormLabel>
              <FormControl>
                <Input
                  className={controlHover}
                  placeholder="Артикул"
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
          name="cashback_type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Тип кешбека</FormLabel>
              <FormControl>
                <Select value={field.value ?? "lcard_cashback"} onValueChange={field.onChange}>
                  <SelectTrigger className={controlHover}>
                    <SelectValue placeholder="Выберите тип кешбека" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percent">Проценты</SelectItem>
                    <SelectItem value="fixed">Постоянный</SelectItem>
                    <SelectItem value="lcard_cashback">По карте лояльности</SelectItem>
                    <SelectItem value="none">Отсутствует</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField
          control={form.control}
          name="unit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Единица измерения</FormLabel>
              <FormControl>
                <SearchSelectWithClassName
                  className={controlHover}
                  value={field.value as any}
                  onChange={(v: number | undefined) => field.onChange(v)}
                  options={UNIT_OPTIONS}
                  placeholder="Единица измерения"
                  emptyText="Нет данных"
                  side="top"
                  maxVisibleItems={5}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Категория</FormLabel>
              <FormControl>
                <SearchSelectWithClassName
                  className={controlHover}
                  value={field.value as any}
                  onChange={(v: number | undefined) => field.onChange(v)}
                  options={CATEGORY_OPTIONS}
                  placeholder="Категория"
                  emptyText="Нет данных"
                  side="top"
                  maxVisibleItems={5}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={form.control}
        name="manufacturer"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Производитель</FormLabel>
            <FormControl>
              <SearchSelectWithClassName
                className={controlHover}
                value={field.value as any}
                onChange={(v: number | undefined) => field.onChange(v)}
                options={MANUFACTURER_OPTIONS}
                placeholder="Производитель"
                emptyText="Нет данных"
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