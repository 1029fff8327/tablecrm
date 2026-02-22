export type Option<V extends string | number = number> = {
  value: V;
  label: string;
};

export type TreeNode = {
  id: number;
  label: string;
  children?: TreeNode[];
};

export type NomenclatureFormTab = "main" | "seo" | "fast";