<script setup lang="ts">
import { computed } from 'vue'
import type { Article } from '@/types'

const props = defineProps<{
  articles: Article[]
}>()

const emit = defineEmits<{
  (e: 'select', yearMonth: string | null): void
}>()

const dateOptions = computed(() => {
  const months = new Set<string>()
  
  props.articles.forEach(article => {
    const [year, month] = article.date.split('-')
    months.add(`${year}-${month}`)
  })
  
  return Array.from(months).sort().reverse().map(ym => {
    const [year, month] = ym.split('-')
    return {
      value: ym,
      label: `${year}年${parseInt(month)}月`
    }
  })
})
</script>

<template>
  <div class="bg-card dark:bg-card-dark rounded-lg shadow-sm border border-border dark:border-border-dark p-4">
    <h3 class="text-sm font-semibold text-text-primary dark:text-text-primary-dark mb-3 uppercase tracking-wider">
      按日期筛选
    </h3>
    <div class="space-y-1">
      <button
        @click="emit('select', null)"
        class="w-full text-left px-3 py-2 text-sm rounded-lg transition-all duration-200 bg-primary text-white"
      >
        全部文章
      </button>
      <button
        v-for="option in dateOptions"
        :key="option.value"
        @click="emit('select', option.value)"
        class="w-full text-left px-3 py-2 text-sm rounded-lg transition-all duration-200 text-text-secondary dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>
