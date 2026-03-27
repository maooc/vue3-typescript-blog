<script setup lang="ts">
import type { Article } from '@/types'
import { computed } from 'vue'

const props = defineProps<{
  article: Article
}>()

const wordCount = computed(() => {
  const text = props.article.content.replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/## /g, '')
    .replace(/\n/g, '')
  return text.length
})

const readingTime = computed(() => {
  const minutes = Math.ceil(wordCount.value / 300)
  return minutes < 1 ? 1 : minutes
})
</script>

<template>
  <router-link 
    :to="`/article/${article.id}`"
    class="block bg-card rounded-lg shadow-sm border border-border p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
  >
    <h2 class="text-xl font-bold text-text-primary mb-2 hover:text-primary transition-colors duration-200">
      {{ article.title }}
    </h2>
    
    <div class="flex flex-wrap items-center gap-4 text-sm text-text-secondary mb-3">
      <div class="flex items-center">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {{ article.date }}
      </div>
      <div class="flex items-center">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        {{ wordCount }} 字
      </div>
      <div class="flex items-center">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        约 {{ readingTime }} 分钟
      </div>
    </div>
    
    <p class="text-text-secondary mb-4 line-clamp-2">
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
