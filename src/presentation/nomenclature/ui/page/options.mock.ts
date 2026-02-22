export type Option<V extends string | number = number> = {
  value: V;
  label: string;
};

export type TreeNode = {
  id: number;
  label: string;
  children?: TreeNode[];
};

export const CATEGORY_OPTIONS: Option<number>[] = [
  { value: 2477, label: "Электроника" },
  { value: 2478, label: "Одежда" },
  { value: 2479, label: "Рыбалка" },
  { value: 2480, label: "Хобби и отдых" },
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