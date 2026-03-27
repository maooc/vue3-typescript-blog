<script setup lang="ts">
import type { TOCItem } from '@/composables/useTOC'

defineProps<{
  items: TOCItem[]
  activeId: string
}>()

const emit = defineEmits<{
  (e: 'select', id: string): void
}>()
</script>

<template>
  <div class="bg-card rounded-lg shadow-sm border border-border p-4">
    <h3 class="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
      文章目录
    </h3>
    <nav class="space-y-1">
      <button
        v-for="item in items"
        :key="item.id"
        @click="emit('select', item.id)"
        :class="[
          'block w-full text-left text-sm py-1.5 px-2 rounded transition-colors duration-200',
          item.level === 2 ? 'pl-2' : 'pl-6',
          activeId === item.id
            ? 'bg-primary/10 text-primary font-medium'
            : 'text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800'
        ]"
      >
        {{ item.text }}
      </button>
    </nav>
    <div v-if="items.length === 0" class="text-sm text-text-secondary py-2">
      暂无目录
    </div>
  </div>
</template>
