<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import TagFilter from '@/components/TagFilter.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import DateFilter from '@/components/DateFilter.vue'
import SkeletonLoading from '@/components/SkeletonLoading.vue'

const loading = ref(true)
const allArticles: Article[] = articles.sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

const selectedTag = ref<string | null>(null)
const searchKeyword = ref('')
const selectedDate = ref<string | null>(null)

onMounted(() => {
  // 模拟加载延迟
  setTimeout(() => {
    loading.value = false
  }, 500)
})

const allTags = computed(() => {
  const tags = new Set<string>()
  allArticles.forEach(article => {
    article.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const filteredArticles = computed(() => {
  return allArticles.filter(article => {
    if (selectedTag.value && !article.tags.includes(selectedTag.value)) {
      return false
    }
    
    if (selectedDate.value && !article.date.startsWith(selectedDate.value)) {
      return false
    }
    
    if (searchKeyword.value) {
      const keyword = searchKeyword.value.toLowerCase()
      const inTitle = article.title.toLowerCase().includes(keyword)
      const inContent = article.content.toLowerCase().includes(keyword)
      const inSummary = article.summary.toLowerCase().includes(keyword)
      if (!inTitle && !inContent && !inSummary) {
        return false
      }
    }
    
    return true
  })
})

const handleTagSelect = (tag: string | null) => {
  selectedTag.value = tag
}

const handleSearch = (keyword: string) => {
  searchKeyword.value = keyword
}

const handleDateSelect = (yearMonth: string | null) => {
  selectedDate.value = yearMonth
}
</script>

<template>
  <div class="min-h-screen bg-background dark:bg-background-dark transition-colors duration-300">
    <NavBar />
    
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="lg:w-64 flex-shrink-0">
          <div class="lg:sticky lg:top-8 space-y-4">
            <SearchBar @search="handleSearch" />
            <TagFilter 
              :tags="allTags" 
              :selected-tag="selectedTag"
              @select="handleTagSelect"
            />
            <DateFilter 
              :articles="allArticles"
              @select="handleDateSelect"
            />
          </div>
        </aside>
        
        <div class="flex-1">
          <div class="mb-6">
            <h1 class="text-2xl font-bold text-text-primary dark:text-text-primary-dark transition-colors duration-300">
              <template v-if="selectedTag">标签: {{ selectedTag }}</template>
              <template v-else-if="selectedDate">{{ selectedDate.replace('-', '年') }}月 文章</template>
              <template v-else-if="searchKeyword">搜索: "{{ searchKeyword }}"</template>
              <template v-else>全部文章</template>
            </h1>
            <p class="text-text-secondary dark:text-text-secondary-dark mt-1 transition-colors duration-300">
              共 {{ filteredArticles.length }} 篇文章
            </p>
          </div>
          
          <div v-if="loading" class="space-y-6">
            <SkeletonLoading :count="3" />
          </div>
          
          <template v-else>
            <div class="space-y-6">
              <ArticleCard 
                v-for="article in filteredArticles" 
                :key="article.id"
                :article="article"
              />
            </div>
            
            <div 
              v-if="filteredArticles.length === 0"
              class="text-center py-12 text-text-secondary dark:text-text-secondary-dark transition-colors duration-300"
            >
              <svg class="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-lg">未找到相关文章</p>
              <p class="text-sm mt-2">尝试其他关键词或筛选条件</p>
            </div>
          </template>
        </div>
      </div>
    </main>
  </div>
</template>
