"use client";

import * as React from "react";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { clampNumber, toOptionalNumber } from "../utils";

import { GLOBAL_CATEGORY_TREE } from "../options.mock";
import { GlobalCategoryTreeSelect } from "../controls/global-category-tree-select";
import { Input } from "@/components/ui/input";
import type { NomenclatureFormValues } from "../schema";
import type { UseFormReturn } from "react-hook-form";
import { cn } from "@/shared/lib/cn";

const controlHover =
  "hover:border-blue-600 focus-visible:border-blue-500 focus-visible:ring-blue-500/20";

const GlobalCategoryTreeSelectWithClassName =
  GlobalCategoryTreeSelect as unknown as React.ComponentType<
    React.ComponentProps<typeof GlobalCategoryTreeSelect> & { className?: string }
  >;

export function FastTab(props: { form: UseFormReturn<NomenclatureFormValues> }) {
  const { form } = props;

  return (
    <div className="space-y-4 pt-0">
      <FormField
        control={form.control}
        name="global_category_id"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Глобальная категория</FormLabel>
            <FormControl>
              <GlobalCategoryTreeSelectWithClassName
                className={controlHover}
                value={field.value as any}
                onChange={(v) => field.onChange(v)}
                placeholder="Выберите глобальную категорию"
                tree={GLOBAL_CATEGORY_TREE}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="marketplace_price"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Цена для маркетплейса</FormLabel>
            <FormControl>
              <div
                className={cn(
                  "flex h-10 w-full overflow-hidden rounded-md border bg-white transition-colors",
                  "hover:border-blue-600",
                  "focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20"
                )}
              >
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={(field.value ?? "") as any}
                  onChange={(e) => field.onChange(toOptionalNumber(e.target.value))}
                  onBlur={field.onBlur}
                  name={field.name}
                  ref={field.ref}
                  placeholder="0.00"
                  className={cn(
                    "h-10 flex-1 rounded-none border-0 bg-transparent",
                    "focus-visible:ring-0 focus-visible:ring-offset-0"
                  )}
                />
                <div className="flex h-10 w-12 items-center justify-center border-l bg-muted/30 text-sm text-muted-foreground">
                  ₽
                </div>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="chatting_percent"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Комиссия маркета</FormLabel>
            <FormControl>
              <div
                className={cn(
                  "flex h-10 w-full overflow-hidden rounded-md border bg-white transition-colors",
                  "hover:border-blue-600",
                  "focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20"
                )}
              >
                <Input
                  type="number"
                  min={4}
                  max={100}
                  step={1}
                  value={(field.value ?? "") as any}
                  onChange={(e) => field.onChange(toOptionalNumber(e.target.value))}
                  onBlur={() => {
                    field.onBlur();
                    const cur = form.getValues("chatting_percent");
                    if (typeof cur === "number" && Number.isFinite(cur) && cur < 4) {
                      form.setValue("chatting_percent", clampNumber(cur, 4, 100), {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                    }
                  }}
                  name={field.name}
                  ref={field.ref}
                  placeholder="4–100"
                  className={cn(
                    "h-10 flex-1 rounded-none border-0 bg-transparent",
                    "focus-visible:ring-0 focus-visible:ring-offset-0"
                  )}
                />
                <div className="flex h-10 w-12 items-center justify-center border-l bg-muted/30 text-sm text-muted-foreground">
                  %
                </div>
              </div>
            </FormControl>

            <div className="text-xs text-muted-foreground">
              Минимум 4%. Если введёшь меньше — автоматически станет 4.
            </div>

            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="qr_hash"
        render={({ field }) => (
          <FormItem>
            <FormLabel>QR-hash</FormLabel>
            <FormControl>
              <Input
                className={controlHover}
                disabled
                placeholder="Автоматически генерируется при сохранении"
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
        name="address"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Адрес</FormLabel>
            <FormControl>
              <Input
                className={controlHover}
                placeholder="Введите адрес"
                {...field}
                value={field.value ?? ""}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField
          control={form.control}
          name="latitude"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Широта</FormLabel>
              <FormControl>
                <Input
                  className={controlHover}
                  disabled
                  placeholder="55.751244"
                  value={(field.value ?? "") as any}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="longitude"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Долгота</FormLabel>
              <FormControl>
                <Input
                  className={controlHover}
                  disabled
                  placeholder="37.618423"
                  value={(field.value ?? "") as any}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}