<script setup lang="ts">
defineProps<{
  count?: number
}>()
</script>

<template>
  <div class="space-y-6">
    <div 
      v-for="i in count" 
      :key="i"
      class="bg-card dark:bg-card-dark rounded-lg shadow-sm border border-border dark:border-border-dark p-6 animate-pulse"
    >
      <div class="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
      <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-3"></div>
      <div class="space-y-2">
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
      </div>
      <div class="flex gap-2 mt-4">
        <div class="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-12"></div>
        <div class="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-16"></div>
        <div class="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-12"></div>
      </div>
    </div>
  </div>
</template>
