import type { Option, TreeNode } from "./types";

export const TYPE_OPTIONS: Option<string>[] = [
  { value: "product", label: "Товар" },
  { value: "service", label: "Услуга" },
  { value: "offer", label: "Предложение" },
  { value: "resource", label: "Ресурс" },
  { value: "rent", label: "Аренда" },
  { value: "realty", label: "Недвижимость" },
  { value: "work", label: "Работа" },
];

export const UNIT_OPTIONS: Option<number>[] = [
  { value: 116, label: "Штука (шт)" },
  { value: 201, label: "Метр (m)" },
  { value: 202, label: "Сантиметр (cm)" },
  { value: 203, label: "Миллиметр (mm)" },
  { value: 204, label: "Дюйм (25,4 mm)" },
  { value: 205, label: "Фут (0,3048 m)" },
  { value: 206, label: "Морская миля (1852 m)" },
];

export const CATEGORY_OPTIONS: Option<number>[] = [
  { value: 2477, label: "Электроника" },
  { value: 2478, label: "Одежда" },
  { value: 2479, label: "Рыбалка" },
  { value: 2480, label: "Хобби и отдых" },
];

export const MANUFACTURER_OPTIONS: Option<number>[] = [
];

export const TAG_SUGGESTIONS: Option<string>[] = [
  { value: "iphone", label: "iphone" },
  { value: "рыбалка", label: "рыбалка" },
  { value: "удочка", label: "удочка" },
];

export const KEYWORD_SUGGESTIONS: Option<string>[] = [
];

export const GLOBAL_CATEGORY_TREE: TreeNode[] = [
  {
    id: 10,
    label: "Для дома и дачи",
    children: [
      { id: 101, label: "Инструменты" },
      { id: 102, label: "Мебель" },
    ],
  },
  {
    id: 20,
    label: "Животные",
    children: [{ id: 201, label: "Товары для собак" }],
  },
  {
    id: 30,
    label: "Запчасти и аксессуары",
    children: [{ id: 301, label: "Автозапчасти" }],
  },
  { id: 40, label: "Недвижимость" },
  { id: 50, label: "Работа" },
  { id: 60, label: "Транспорт" },
  { id: 70, label: "Услуги" },
  { id: 80, label: "Хобби и отдых" },
  { id: 90, label: "Электроника" },
];