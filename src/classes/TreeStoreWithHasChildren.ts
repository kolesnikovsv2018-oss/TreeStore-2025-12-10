import type { ITreeItem } from "@/types/TreeStore";

import { TreeStore } from "./TreeStore";

/**
 * Расширение TreeStore с возможностью проверки наличия дочерних элементов
 * для заданного элемента
 * hasChildren - не входил в изначальное ТЗ, добавлен для оптимизации
 * 
 * чтобы TreeStore остаться в рамках имеющегося интерфейса ITreeItem
 */
export class TreeStoreWithHasChildren extends TreeStore {
  /**
   * Проверяет, есть ли у элемента дочерние элементы
   */
  hasChildren(item: ITreeItem): boolean {
    return this.items.some(
      (child) => child.parentId === item.id,
    );
  }
}
