<script setup lang="ts">
import { ref, computed } from 'vue'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import TagFilter from '@/components/TagFilter.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import SearchFilter from '@/components/SearchFilter.vue'
import ArticleSkeleton from '@/components/ArticleSkeleton.vue'
import BackToTop from '@/components/BackToTop.vue'

const allArticles: Article[] = articles.sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

const selectedTag = ref<string | null>(null)
const searchQuery = ref('')
const selectedYearMonth = ref<string | null>(null)
const isLoading = ref(true)

setTimeout(() => {
  isLoading.value = false
}, 500)

const allTags = computed(() => {
  const tags = new Set<string>()
  allArticles.forEach(article => {
    article.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const filteredArticles = computed(() => {
  let result = allArticles

  if (selectedTag.value) {
    result = result.filter(article => 
      article.tags.includes(selectedTag.value!)
    )
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(article =>
      article.title.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query)
    )
  }

  if (selectedYearMonth.value) {
    result = result.filter(article =>
      article.date.startsWith(selectedYearMonth.value!)
    )
  }

  return result
})

const handleTagSelect = (tag: string | null) => {
  selectedTag.value = tag
}

const handleSearch = (query: string) => {
  searchQuery.value = query
}

const handleDateFilter = (yearMonth: string | null) => {
  selectedYearMonth.value = yearMonth
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <NavBar />
    
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <div class="lg:sticky lg:top-8 space-y-6">
            <SearchFilter 
              :articles="allArticles"
              @search="handleSearch"
              @filter-by-date="handleDateFilter"
            />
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
              <template v-if="selectedTag">
                标签: {{ selectedTag }}
              </template>
              <template v-else-if="searchQuery">
                搜索: {{ searchQuery }}
              </template>
              <template v-else-if="selectedYearMonth">
                {{ selectedYearMonth.replace('-', '年') }}月
              </template>
              <template v-else>
                全部文章
              </template>
            </h1>
            <p class="text-text-secondary mt-1">
              共 {{ filteredArticles.length }} 篇文章
            </p>
          </div>
          
          <TransitionGroup 
            name="slide-up" 
            tag="div" 
            class="space-y-6"
          >
            <template v-if="isLoading">
              <ArticleSkeleton v-for="i in 3" :key="'skeleton-' + i" />
            </template>
            <template v-else-if="filteredArticles.length > 0">
              <ArticleCard 
                v-for="article in filteredArticles" 
                :key="article.id"
                :article="article"
              />
            </template>
            <div 
              v-else
              key="empty"
              class="text-center py-12 text-text-secondary"
            >
              <svg class="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-lg">暂无匹配的文章</p>
              <p class="text-sm mt-2">尝试调整搜索条件或筛选标签</p>
            </div>
          </TransitionGroup>
        </div>
      </div>
    </main>
    
    <BackToTop />
  </div>
</template>
