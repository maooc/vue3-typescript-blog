import { ref, computed } from 'vue'
import type { Article } from '@/types'

export interface SearchResult extends Article {
  relevance: number
}

export function useSearch(articles: Article[]) {
  const searchQuery = ref('')
  const selectedYear = ref<string | null>(null)
  const selectedMonth = ref<string | null>(null)

  const availableYears = computed(() => {
    const years = new Set<string>()
    articles.forEach(article => {
      const year = article.date.split('-')[0]
      years.add(year)
    })
    return Array.from(years).sort((a, b) => b.localeCompare(a))
  })

  const availableMonths = computed(() => {
    if (!selectedYear.value) return []
    const months = new Set<string>()
    articles.forEach(article => {
      const [year, month] = article.date.split('-')
      if (year === selectedYear.value) {
        months.add(month)
      }
    })
    return Array.from(months).sort()
  })

  const searchResults = computed<SearchResult[]>(() => {
    let results: SearchResult[] = articles.map(a => ({ ...a, relevance: 1 }))

    // 日期筛选
    if (selectedYear.value) {
      results = results.filter(article =>
        article.date.startsWith(selectedYear.value!)
      )
    }
    if (selectedMonth.value) {
      results = results.filter(article => {
        const [, month] = article.date.split('-')
        return month === selectedMonth.value
      })
    }

    // 关键词搜索
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase().trim()
      results = results
        .map(article => {
          let relevance = 0
          const titleLower = article.title.toLowerCase()
          const contentLower = article.content.toLowerCase()
          const summaryLower = article.summary.toLowerCase()

          // 标题匹配权重最高
          if (titleLower.includes(query)) {
            relevance += 10
            if (titleLower.startsWith(query)) relevance += 5
          }

          // 内容匹配
          const contentMatches = (contentLower.match(new RegExp(query, 'g')) || []).length
          relevance += contentMatches * 2

          // 摘要匹配
          if (summaryLower.includes(query)) {
            relevance += 5
          }

          // 标签匹配
          const tagMatch = article.tags.some(tag =>
            tag.toLowerCase().includes(query)
          )
          if (tagMatch) relevance += 3

          return { ...article, relevance }
        })
        .filter(article => article.relevance > 0)
        .sort((a, b) => b.relevance - a.relevance)
    }

    return results
  })

  const clearFilters = () => {
    searchQuery.value = ''
    selectedYear.value = null
    selectedMonth.value = null
  }

  return {
    searchQuery,
    selectedYear,
    selectedMonth,
    availableYears,
    availableMonths,
    searchResults,
    clearFilters
  }
}
