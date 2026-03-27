<script setup lang="ts">
import { computed } from 'vue'

export interface TocItem {
  id: string
  text: string
  level: number
}

const props = defineProps<{
  items: TocItem[]
}>()

const emit = defineEmits<{
  (e: 'jump', id: string): void
}>()

const scrollToHeading = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    const navHeight = 64
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - navHeight
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
    emit('jump', id)
  }
}

const groupedItems = computed(() => {
  return props.items.map(item => ({
    ...item,
    indent: item.level === 2 ? 0 : item.level === 3 ? 1 : 2
  }))
})
</script>

<template>
  <div v-if="items.length > 0" class="bg-card rounded-lg shadow-sm border border-border p-4">
    <h3 class="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
      目录
    </h3>
    <nav class="space-y-1 max-h-[calc(100vh-200px)] overflow-y-auto">
      <button
        v-for="item in groupedItems"
        :key="item.id"
        @click="scrollToHeading(item.id)"
        :class="[
          'block w-full text-left text-sm py-1.5 px-2 rounded transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 truncate',
          item.indent === 0 ? 'text-text-primary font-medium' : '',
          item.indent === 1 ? 'text-text-secondary pl-4 border-l-2 border-gray-200 dark:border-gray-600 ml-2' : '',
          item.indent === 2 ? 'text-text-secondary pl-6 text-xs' : ''
        ]"
        :title="item.text"
      >
        {{ item.text }}
      </button>
    </nav>
  </div>
</template>
