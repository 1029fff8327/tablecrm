import { z } from "zod";

const intIdOpt = (min: number, max: number) =>
  z.number().int().min(min).max(max).optional();

export const schema = z.object({
  name: z.string().min(1, "Название обязательно"),
  type: z.string().default("product"),

  description_short: z.string().optional(),
  description_long: z.string().optional(),
  code: z.string().optional(),

  tags: z.array(z.string()).default([]),

  unit: intIdOpt(1, 999999),
  category: intIdOpt(1, 999999),
  manufacturer: intIdOpt(1, 999999),

  cashback_type: z.string().optional(),

  seo_title: z.string().optional(),
  seo_description: z.string().optional(),
  seo_keywords: z.array(z.string()).default([]),

  global_category_id: intIdOpt(1, 999999),

  marketplace_price: z.number().min(0, "Цена не может быть меньше 0").optional(),

  chatting_percent: z
    .number()
    .min(4, "Минимум 4%")
    .max(100, "Максимум 100%")
    .optional(),

  qr_hash: z.string().optional(),

  address: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type NomenclatureFormValues = z.infer<typeof schema>;

export const DEFAULTS: NomenclatureFormValues = {
  name: "",
  type: "product",
  description_short: "",
  description_long: "",
  code: "",

  tags: [],

  unit: undefined,
  category: undefined,
  manufacturer: undefined,

  cashback_type: "lcard_cashback",

  seo_title: "",
  seo_description: "",
  seo_keywords: [],

  global_category_id: undefined,

  marketplace_price: undefined,
  chatting_percent: undefined,

  qr_hash: "",
  address: "",
  latitude: undefined,
  longitude: undefined,
};

export function normalizeInitial(
  input?: Partial<NomenclatureFormValues>
): Partial<NomenclatureFormValues> | undefined {
  if (!input) return undefined;

  const norm = { ...input } as any;

  const strKeys = [
    "name",
    "type",
    "description_short",
    "description_long",
    "code",
    "cashback_type",
    "seo_title",
    "seo_description",
    "qr_hash",
    "address",
  ];
  for (const k of strKeys) if (norm[k] === null) norm[k] = "";

  const numKeys = [
    "unit",
    "category",
    "manufacturer",
    "global_category_id",
    "marketplace_price",
    "chatting_percent",
    "latitude",
    "longitude",
  ];
  for (const k of numKeys) if (norm[k] === null) norm[k] = undefined;

  if (!Array.isArray(norm.tags)) norm.tags = [];
  if (!Array.isArray(norm.seo_keywords)) norm.seo_keywords = [];

  return norm;
}