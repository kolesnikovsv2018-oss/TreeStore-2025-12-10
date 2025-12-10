import { ITreeItem } from "@/types/TreeStore";

export class TreeStore {
  protected items: ITreeItem[] = [];

  constructor(startItems: ITreeItem[] = []) {
    this.items = startItems;
  }

  /**
   * Возвращает исходный массив элементов
   */
  getAll(): ITreeItem[] {
    return this.items;
    // если нужна защита от внешних изменений массива,
    // то можно вернуть копию
    // return [...this.items];
  }

  /**
   * Возвращает элемент по id
   */
  getItem(id: string | number): ITreeItem | undefined {
    return this.items.find(item => item.id === id);
  }

  /**
   * Возвращает массив прямых дочерних элементов для элемента с заданным id
   */
  getChildren(id: string | number): ITreeItem[] {
    return this.items.filter(item => item.parentId === id);
  }

  /**
   * Возвращает массив всех дочерних элементов (рекурсивно) для элемента с заданным id
   */
  getAllChildren(id: string | number): ITreeItem[] {
    const result: ITreeItem[] = [];

    const collectChildren = (parentId: string | number) => {
      const children = this.getChildren(parentId);
      children.forEach(child => {
        result.push(child);
        collectChildren(child.id);
      });
    };

    collectChildren(id);
    return result;
  }

  /**
   * Возвращает цепочку родительских элементов от заданного элемента до корня
   * Порядок: от самого элемента вверх до корневого элемента
   */
  getAllParents(id: string | number): ITreeItem[] {
    const result: ITreeItem[] = [];
    let currentItem = this.getItem(id);

    while (currentItem) {
      result.push(currentItem);
      if (currentItem.parentId === null) {
        break;
      }
      currentItem = this.getItem(currentItem.parentId);
    }

    return result;
  }

  /**
   * Добавляет новый элемент в хранилище
   */
  addItem(newItem: ITreeItem): void {
    // Проверка на дубликат id
    if (this.items.some(item => item.id === newItem.id)) {
      throw new Error(`Item with id ${newItem.id} already exists`);
    }
    this.items.push(newItem);
  }

  /**
   * Удаляет элемент и все его дочерние элементы из хранилища
   */
  removeItem(id: string | number): void {
    const toRemove = [id];
    let index = 0;

    while (index < toRemove.length) {
      const currentId = toRemove[index];
      const children = this.getChildren(currentId);
      children.forEach(child => toRemove.push(child.id));
      index++;
    }

    this.items = this.items.filter(item => !toRemove.includes(item.id));
  }

  /**
   * Обновляет элемент в хранилище
   * @returns true если элемент был обновлен, false если не найден
   */
  updateItem(updatedItem: ITreeItem): boolean {
    const index = this.items.findIndex(item => item.id === updatedItem.id);
    if (index !== -1) {
      this.items[index] = updatedItem;
      return true;
    }
    return false;
  }
}