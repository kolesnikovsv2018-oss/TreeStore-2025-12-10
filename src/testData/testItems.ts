import { ITreeItem } from "@/types/TreeStore";

export const testItems: ITreeItem[] = [
  { id: 1, parentId: null, label: 'Айтем 1' },
  { id: '91064cee', parentId: 1, label: 'Айтем 2' },
  { id: 3, parentId: 1, label: 'Айтем 3' },
  { id: 4, parentId: '91064cee', label: 'Айтем 4' },
  { id: 5, parentId: '91064cee', label: 'Айтем 5' },
  { id: 6, parentId: '91064cee', label: 'Айтем 6' },
  { id: 7, parentId: 4, label: 'Айтем 7' },
  { id: 8, parentId: 4, label: 'Айтем 8' },

  // For additional testing
  // { id: 9, parentId: null, label: 'Айтем 9' },
  // { id: '91064cee-2', parentId: 9, label: 'Айтем 10' },
  // { id: 11, parentId: 9, label: 'Айтем 11' },
  // { id: 12, parentId: '91064cee-2', label: 'Айтем 12' },
  // { id: 13, parentId: '91064cee-2', label: 'Айтем 13' },
  // { id: 14, parentId: '91064cee-2', label: 'Айтем 14' },
  // { id: 15, parentId: 12, label: 'Айтем 15' },
  // { id: 16, parentId: 12, label: 'Айтем 16' },
];
