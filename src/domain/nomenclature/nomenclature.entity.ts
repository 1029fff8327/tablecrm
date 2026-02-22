export type NomenclatureType =
  | "product"
  | "service"
  | "offer"
  | "resource"
  | "rent"
  | "realty"
  | "work"
  | string;

export type Nomenclature = {
  id?: string | number;
  name: string;
  type: NomenclatureType;

  description_short?: string;
  description_long?: string;
  code?: string;

  tags?: string[];
  unit?: number;
  category?: number;
  manufacturer?: number;
  cashback_type?: string;

  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string[];

  global_category_id?: number;

  marketplace_price?: number;
  chatting_percent?: number;

  address?: string;
  latitude?: number;
  longitude?: number;

  imageDataUrl?: string;
};