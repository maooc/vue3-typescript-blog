<script setup lang="ts">
import type { Article } from '@/types'

defineProps<{
  article: Article
}>()
</script>

<template>
  <router-link 
    :to="`/article/${article.id}`"
    class="block bg-card dark:bg-card-dark rounded-lg shadow-sm border border-border dark:border-border-dark p-6 hover:shadow-md transition-all duration-200 cursor-pointer"
  >
    <h2 class="text-xl font-bold text-text-primary dark:text-text-primary-dark mb-2 hover:text-primary transition-colors duration-200">
      {{ article.title }}
    </h2>
    
    <div class="flex items-center text-sm text-text-secondary dark:text-text-secondary-dark mb-3">
      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      {{ article.date }}
    </div>
    
    <p class="text-text-secondary dark:text-text-secondary-dark mb-4 line-clamp-2">
      {{ article.summary }}
    </p>
    
    <div class="flex flex-wrap gap-2">
      <span 
        v-for="tag in article.tags" 
        :key="tag"
        class="px-2 py-1 text-xs bg-accent/20 text-secondary rounded-full"
      >
        {{ tag }}
      </span>
    </div>
  </router-link>
</template>
