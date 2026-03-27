<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Article } from '@/types'

const props = defineProps<{
  articles: Article[]
}>()

const emit = defineEmits<{
  (e: 'search', query: string): void
  (e: 'filterByDate', yearMonth: string | null): void
}>()

const searchQuery = ref('')
const selectedYearMonth = ref<string | null>(null)

const availableDates = computed(() => {
  const dateMap = new Map<string, number>()
  props.articles.forEach(article => {
    const yearMonth = article.date.substring(0, 7)
    dateMap.set(yearMonth, (dateMap.get(yearMonth) || 0) + 1)
  })
  return Array.from(dateMap.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([date, count]) => ({
      value: date,
      label: `${date.replace('-', '年')}月`,
      count
    }))
})

const handleSearch = () => {
  emit('search', searchQuery.value)
}

const handleDateFilter = () => {
  emit('filterByDate', selectedYearMonth.value)
}

const clearSearch = () => {
  searchQuery.value = ''
  emit('search', '')
}

const clearDateFilter = () => {
  selectedYearMonth.value = null
  emit('filterByDate', null)
}

watch(searchQuery, () => {
  handleSearch()
})
</script>

<template>
  <div class="space-y-4">
    <div class="bg-card rounded-lg shadow-sm border border-border p-4">
      <h3 class="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
        搜索文章
      </h3>
      <div class="relative">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="输入关键词搜索..."
          class="w-full px-4 py-2 pr-10 border border-border rounded-lg bg-background text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200"
        />
        <button
          v-if="searchQuery"
          @click="clearSearch"
          class="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-text-secondary hover:text-text-primary"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <svg
          v-else
          class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>

    <div class="bg-card rounded-lg shadow-sm border border-border p-4">
      <h3 class="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
        日期筛选
      </h3>
      <select
        v-model="selectedYearMonth"
        @change="handleDateFilter"
        class="w-full px-4 py-2 border border-border rounded-lg bg-background text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-200 cursor-pointer"
      >
        <option :value="null">全部日期</option>
        <option v-for="date in availableDates" :key="date.value" :value="date.value">
          {{ date.label }} ({{ date.count }})
        </option>
      </select>
      <button
        v-if="selectedYearMonth"
        @click="clearDateFilter"
        class="mt-2 text-sm text-primary hover:text-secondary transition-colors duration-200"
      >
        清除筛选
      </button>
    </div>
  </div>
</template>
