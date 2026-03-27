<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'

const route = useRoute()
const articleId = Number(route.params.id)

const article = computed<Article | undefined>(() => 
  articles.find(a => a.id === articleId)
)

const formattedContent = computed(() => {
  if (!article.value) return ''
  return article.value.content
    .replace(/## (.*)/g, '<h2>$1</h2>')
    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n\n/g, '</p><p>')
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <NavBar />
    
    <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-link 
        to="/" 
        class="inline-flex items-center text-primary hover:text-secondary mb-6 transition-colors duration-200"
      >
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        返回首页
      </router-link>
      
      <article v-if="article" class="bg-card rounded-lg shadow-sm border border-border p-6 sm:p-10">
        <header class="mb-8">
          <h1 class="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            {{ article.title }}
          </h1>
          
          <div class="flex flex-wrap items-center gap-4 text-text-secondary">
            <div class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {{ article.date }}
            </div>
            
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tag in article.tags" 
                :key="tag"
                class="px-2 py-1 text-xs bg-accent/20 text-secondary rounded-full"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </header>
        
        <div 
          class="prose max-w-none"
          v-html="formattedContent"
        ></div>
      </article>
      
      <div v-else class="text-center py-12">
        <p class="text-text-secondary text-lg">文章不存在</p>
        <router-link to="/" class="text-primary hover:underline mt-4 inline-block">
          返回首页
        </router-link>
      </div>
    </main>
  </div>
</template>
