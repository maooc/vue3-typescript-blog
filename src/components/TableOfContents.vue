<script setup lang="ts">
import type { TOCItem } from '@/composables/useContentProcessor'

defineProps<{
  items: TOCItem[]
}>()

const handleClick = (e: MouseEvent, id: string) => {
  e.preventDefault()
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="bg-card dark:bg-card-dark rounded-lg shadow-sm border border-border dark:border-border-dark p-4">
    <h3 class="text-sm font-semibold text-text-primary dark:text-text-primary-dark mb-3 uppercase tracking-wider">
      文章目录
    </h3>
    <nav v-if="items.length > 0" class="space-y-1">
      <a
        v-for="item in items"
        :key="item.id"
        :href="`#${item.id}`"
        :class="[
          'block text-sm transition-colors duration-200 hover:text-primary',
          item.level === 2 
            ? 'text-text-secondary dark:text-text-secondary-dark pl-0' 
            : 'text-text-secondary dark:text-text-secondary-dark pl-4'
        ]"
        @click="handleClick($event, item.id)"
      >
        {{ item.text }}
      </a>
    </nav>
    <p v-else class="text-sm text-text-secondary dark:text-text-secondary-dark">
      暂无目录
    </p>
  </div>
</template>
