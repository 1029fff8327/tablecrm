import { Nomenclature } from "@/domain/nomenclature/nomenclature.entity";

export function stableKey(it: Nomenclature) {
  return String(it.id ?? it.name ?? "local");
}

export function rowKey(it: Nomenclature, idx: number) {
  return `${stableKey(it)}_${idx}`;
}

export function typeLabel(t?: string) {
  switch (t) {
    case "product":
      return "Товар";
    case "service":
      return "Услуга";
    case "offer":
      return "Предложение";
    case "resource":
      return "Ресурс";
    case "rent":
      return "Аренда";
    case "realty":
      return "Недвижимость";
    case "work":
      return "Работа";
    default:
      return t || "—";
  }
}