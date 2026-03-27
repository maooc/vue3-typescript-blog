<script setup lang="ts">
import { ref, computed } from 'vue'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import TagFilter from '@/components/TagFilter.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import SearchBox from '@/components/SearchBox.vue'
import DateFilter from '@/components/DateFilter.vue'
import BackToTop from '@/components/BackToTop.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import { useSearch } from '@/composables/useSearch'

const allArticles: Article[] = articles.sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)

const selectedTag = ref<string | null>(null)
const loading = ref(true)

const {
  searchQuery,
  selectedYear,
  selectedMonth,
  availableYears,
  availableMonths,
  searchResults,
  clearFilters
} = useSearch(allArticles)

const allTags = computed(() => {
  const tags = new Set<string>()
  allArticles.forEach(article => {
    article.tags.forEach(tag => tags.add(tag))
  })
  return Array.from(tags)
})

const filteredArticles = computed(() => {
  let results = searchResults.value
  
  if (selectedTag.value) {
    results = results.filter(article => 
      article.tags.includes(selectedTag.value!)
    )
  }
  
  return results
})

const handleTagSelect = (tag: string | null) => {
  selectedTag.value = tag
}

const hasActiveFilters = computed(() => {
  return searchQuery.value || selectedYear.value || selectedMonth.value || selectedTag.value
})

// 模拟加载
setTimeout(() => {
  loading.value = false
}, 500)
</script>

<template>
  <div class="min-h-screen bg-background">
    <NavBar />
    
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- 左侧边栏 -->
        <aside class="lg:w-64 flex-shrink-0 space-y-6">
          <div class="lg:sticky lg:top-24 space-y-6">
            <!-- 搜索框 -->
            <SearchBox 
              v-model="searchQuery"
              placeholder="搜索文章标题或内容..."
            />
            
            <!-- 日期筛选 -->
            <DateFilter
              :years="availableYears"
              :months="availableMonths"
              v-model:selected-year="selectedYear"
              v-model:selected-month="selectedMonth"
            />
            
            <!-- 标签筛选 -->
            <TagFilter 
              :tags="allTags" 
              :selected-tag="selectedTag"
              @select="handleTagSelect"
            />
          </div>
        </aside>
        
        <!-- 主内容区 -->
        <div class="flex-1">
          <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-2xl font-bold text-text-primary">
                <span v-if="searchQuery">搜索结果: "{{ searchQuery }}"</span>
                <span v-else-if="selectedTag">标签: {{ selectedTag }}</span>
                <span v-else-if="selectedYear">
                  {{ selectedYear }}年{{ selectedMonth ? selectedMonth + '月' : '' }}
                </span>
                <span v-else>全部文章</span>
              </h1>
              <p class="text-text-secondary mt-1">
                共 {{ filteredArticles.length }} 篇文章
              </p>
            </div>
            
            <button
              v-if="hasActiveFilters"
              @click="clearFilters(); selectedTag = null"
              class="text-sm text-primary hover:text-secondary transition-colors"
            >
              清除筛选
            </button>
          </div>
          
          <!-- 骨架屏 -->
          <div v-if="loading" class="space-y-6">
            <SkeletonCard v-for="i in 3" :key="i" />
          </div>
          
          <!-- 文章列表 -->
          <div v-else class="space-y-6">
            <ArticleCard 
              v-for="article in filteredArticles" 
              :key="article.id"
              :article="article"
            />
          </div>
          
          <div 
            v-if="!loading && filteredArticles.length === 0"
            class="text-center py-12 text-text-secondary"
          >
            <svg class="w-16 h-16 mx-auto mb-4 text-text-secondary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-lg">没有找到相关文章</p>
            <button
              @click="clearFilters(); selectedTag = null"
              class="mt-4 text-primary hover:underline"
            >
              清除筛选条件
            </button>
          </div>
        </div>
      </div>
    </main>
    
    <BackToTop />
  </div>
</template>
