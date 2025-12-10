import { childrenKey } from "@/constants/app";

export interface ITreeItem {
  id: string | number;
  parentId: string | number | null;
  label: string;
}

export interface ITreeNestedItem extends ITreeItem {
  index: number;
  category: string;
  [childrenKey]?: ITreeNestedItem[];
}
