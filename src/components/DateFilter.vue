<script setup lang="ts">
defineProps<{
  years: string[]
  months: string[]
  selectedYear: string | null
  selectedMonth: string | null
}>()

const emit = defineEmits<{
  (e: 'update:selectedYear', value: string | null): void
  (e: 'update:selectedMonth', value: string | null): void
}>()

const handleYearChange = (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  emit('update:selectedYear', value || null)
  emit('update:selectedMonth', null)
}

const handleMonthChange = (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  emit('update:selectedMonth', value || null)
}
</script>

<template>
  <div class="bg-card rounded-lg shadow-sm border border-border p-4">
    <h3 class="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
      日期筛选
    </h3>
    <div class="space-y-3">
      <div>
        <label class="block text-xs text-text-secondary mb-1">年份</label>
        <select
          :value="selectedYear || ''"
          @change="handleYearChange"
          class="w-full px-3 py-2 border border-border rounded-lg bg-card text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
        >
          <option value="">全部年份</option>
          <option v-for="year in years" :key="year" :value="year">
            {{ year }}年
          </option>
        </select>
      </div>
      <div v-if="selectedYear && months.length > 0">
        <label class="block text-xs text-text-secondary mb-1">月份</label>
        <select
          :value="selectedMonth || ''"
          @change="handleMonthChange"
          class="w-full px-3 py-2 border border-border rounded-lg bg-card text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
        >
          <option value="">全部月份</option>
          <option v-for="month in months" :key="month" :value="month">
            {{ month }}月
          </option>
        </select>
      </div>
    </div>
  </div>
</template>
