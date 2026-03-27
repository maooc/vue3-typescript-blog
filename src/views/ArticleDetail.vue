<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import TableOfContents from '@/components/TableOfContents.vue'
import { useContentProcessor } from '@/composables/useContentProcessor'

const route = useRoute()
const articleId = Number(route.params.id)

const article = computed<Article | undefined>(() => 
  articles.find(a => a.id === articleId)
)

const contentData = computed(() => {
  if (!article.value) return null
  return useContentProcessor(article.value.content)
})

const formattedContent = computed(() => contentData.value?.processedContent || '')
const toc = computed(() => contentData.value?.toc.value ?? [])
const stats = computed(() => contentData.value?.stats.value ?? { wordCount: 0, charCount: 0, readingTime: 0 })
</script>

<template>
  <div class="min-h-screen bg-background dark:bg-background-dark transition-colors duration-300">
    <NavBar />
    
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-link 
        to="/" 
        class="inline-flex items-center text-primary hover:text-secondary mb-6 transition-colors duration-200"
      >
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        返回首页
      </router-link>
      
      <template v-if="article">
        <div class="flex flex-col lg:flex-row gap-8">
          <article class="flex-1 bg-card dark:bg-card-dark rounded-lg shadow-sm border border-border dark:border-border-dark p-6 sm:p-10 transition-colors duration-300">
            <header class="mb-8">
              <h1 class="text-3xl sm:text-4xl font-bold text-text-primary dark:text-text-primary-dark mb-4 transition-colors duration-300">
                {{ article.title }}
              </h1>
              
              <div class="flex flex-wrap items-center gap-4 text-text-secondary dark:text-text-secondary-dark transition-colors duration-300">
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
                  {{ stats.wordCount }} 字
                </div>
                
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  约 {{ stats.readingTime }} 分钟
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
          
          <aside class="lg:w-64 flex-shrink-0">
            <div class="lg:sticky lg:top-8 space-y-4">
              <TableOfContents :items="toc" />
            </div>
          </aside>
        </div>
      </template>
      
      <div v-else class="text-center py-12">
        <p class="text-text-secondary dark:text-text-secondary-dark text-lg transition-colors duration-300">文章不存在</p>
        <router-link to="/" class="text-primary hover:underline mt-4 inline-block">
          返回首页
        </router-link>
      </div>
    </main>
  </div>
</template>
