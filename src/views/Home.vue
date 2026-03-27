<script setup lang="ts">
import { ref, computed } from 'vue'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import TagFilter from '@/components/TagFilter.vue'
import ArticleCard from '@/components/ArticleCard.vue'

const allArticles: Article[] = articles.sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

const selectedTag = ref<string | null>(null)

const allTags = computed(() => {
  const tags = new Set<string>()
  allArticles.forEach(article => {
    article.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const filteredArticles = computed(() => {
  if (!selectedTag.value) return allArticles
  return allArticles.filter(article => 
    article.tags.includes(selectedTag.value!)
  )
})

const handleTagSelect = (tag: string | null) => {
  selectedTag.value = tag
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <NavBar />
    
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <div class="lg:sticky lg:top-8">
            <TagFilter 
              :tags="allTags" 
              :selected-tag="selectedTag"
              @select="handleTagSelect"
            />
          </div>
        </aside>
        
        <div class="flex-1">
          <div class="mb-6">
            <h1 class="text-2xl font-bold text-text-primary">
              {{ selectedTag ? `标签: ${selectedTag}` : '全部文章' }}
            </h1>
            <p class="text-text-secondary mt-1">
              共 {{ filteredArticles.length }} 篇文章
            </p>
          </div>
          
          <div class="space-y-6">
            <ArticleCard 
              v-for="article in filteredArticles" 
              :key="article.id"
              :article="article"
            />
          </div>
          
          <div 
            v-if="filteredArticles.length === 0"
            class="text-center py-12 text-text-secondary"
          >
            暂无文章
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
