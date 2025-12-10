<script setup lang="ts">
import { computed } from 'vue';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { TreeDataModule } from 'ag-grid-enterprise';
import { AgGridVue } from "ag-grid-vue3"; // Vue Data Grid Component

import type { ITreeNestedItem, ITreeItem } from '@/types/TreeStore';

import { TreeStoreWithHasChildren } from './classes/TreeStoreWithHasChildren';
import { childrenKey } from '@/constants/app';

import { testItems } from "@/testData/testItems";
import { testColumnDefs, autoGroupColumnDef } from "@/testData/testColumnDefs";

// Register all Community features
ModuleRegistry.registerModules([AllCommunityModule, TreeDataModule]);

enum categoryMap {
  GROUP = 'Группа',
  ITEM = 'Элемент',
};

const treeStore = new TreeStoreWithHasChildren(testItems);

// Кэш для определения типа категории
const categoryTypeCache = new Map<string | number, string>();

const nestedData = computed(
  () => generateNestedItems(treeStore.getAll())
);

function getCategoryType(item: ITreeItem): string {
  if (categoryTypeCache.has(item.id)) {
    return categoryTypeCache.get(item.id)!;
  }

  const hasChildren = treeStore.hasChildren(item);
  const category = hasChildren ? categoryMap.GROUP : categoryMap.ITEM;
  categoryTypeCache.set(item.id, category);

  return category;
};

function generateNestedItems(items: ITreeItem[]): ITreeNestedItem[] {
  let index = 1;

  function generateNestedItem(item: ITreeItem): ITreeNestedItem {
    if (!item) {
      throw new Error('Item is undefined');
    }

    const resItem: ITreeNestedItem = {
      ...item,
      index: index++,
      category: getCategoryType(item),
      [childrenKey]: treeStore.getChildren(item.id).map(
        (child) => generateNestedItem(child),
      ),
    };

    return resItem;
  }

  return items
    .filter((item) => item.parentId === null)
    .map((item) => generateNestedItem(item));
}
</script>

<template>
  <div class="tree-store-container">
    <h1 class="tree-store__title">You did it!</h1>
    <AgGridVue
      class="ag-theme-alpine tree-store__grid"
      :rowData="nestedData"
      :treeData="true"
      :treeDataChildrenField="childrenKey"
      :autoGroupColumnDef="autoGroupColumnDef"
      :columnDefs="testColumnDefs"
    />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
  border: 0 solid;
  outline: none;
  box-sizing: border-box;
}
</style>

<style scoped>
.tree-store-container {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;

  margin: 0;
  padding: 16px;
  border: 0 solid;
  outline: none;
  box-sizing: border-box;

  width: 100%;
  min-height: 0;
}

.tree-store__title {
  flex: 0 0;
}

.tree-store__grid {
  flex-grow: 1;
  min-height: 300px;
  width: 100%;
  height: 500px;
}
</style>
