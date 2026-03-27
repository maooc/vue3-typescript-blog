<script setup lang="ts">
import { computed, ref, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import Prism from 'prismjs'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-css'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-markup'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import Toc, { type TocItem } from '@/components/Toc.vue'
import BackToTop from '@/components/BackToTop.vue'

const route = useRoute()
const articleId = Number(route.params.id)

const article = computed<Article | undefined>(() => 
  articles.find(a => a.id === articleId)
)

const tocItems = ref<TocItem[]>([])
const isLoading = ref(true)

const wordCount = computed(() => {
  if (!article.value) return 0
  const text = article.value.content.replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/#{1,6} /g, '')
    .replace(/\n/g, '')
  return text.length
})

const readingTime = computed(() => {
  const minutes = Math.ceil(wordCount.value / 300)
  return minutes < 1 ? 1 : minutes
})

const generateHeadingId = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const extractHeadings = (content: string): TocItem[] => {
  const headings: TocItem[] = []
  const lines = content.split('\n')
  
  lines.forEach(line => {
    const h2Match = line.match(/^## (.+)$/)
    const h3Match = line.match(/^### (.+)$/)
    
    if (h2Match) {
      const text = h2Match[1].trim()
      const id = generateHeadingId(text)
      headings.push({ id, text, level: 2 })
    } else if (h3Match) {
      const text = h3Match[1].trim()
      const id = generateHeadingId(text)
      headings.push({ id, text, level: 3 })
    }
  })
  
  return headings
}

const processContent = (content: string): string => {
  return content
    .replace(/### (.*)/g, (_, text) => {
      const id = generateHeadingId(text.trim())
      return `<h3 id="${id}">${text}</h3>`
    })
    .replace(/## (.*)/g, (_, text) => {
      const id = generateHeadingId(text.trim())
      return `<h2 id="${id}">${text}</h2>`
    })
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      const language = lang || 'plaintext'
      const highlighted = Prism.highlight(
        code.trim(),
        Prism.languages[language] || Prism.languages.plaintext,
        language
      )
      return `<pre class="language-${language}"><code class="language-${language}">${highlighted}</code></pre>`
    })
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n\n/g, '</p><p>')
}

const formattedContent = computed(() => {
  if (!article.value) return ''
  return processContent(article.value.content)
})

onMounted(() => {
  if (article.value) {
    tocItems.value = extractHeadings(article.value.content)
    nextTick(() => {
      Prism.highlightAll()
      isLoading.value = false
    })
  }
})

watch(() => route.params.id, () => {
  isLoading.value = true
  if (article.value) {
    tocItems.value = extractHeadings(article.value.content)
    nextTick(() => {
      Prism.highlightAll()
      isLoading.value = false
    })
  }
})
</script>

<template>
  <div class="min-h-screen bg-background">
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
      
      <div class="flex flex-col lg:flex-row gap-8">
        <article v-if="article" class="flex-1 bg-card rounded-lg shadow-sm border border-border p-6 sm:p-10 animate-fade-in">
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
                约 {{ readingTime }} 分钟阅读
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
        
        <aside v-if="tocItems.length > 0" class="lg:w-64 flex-shrink-0">
          <div class="lg:sticky lg:top-8">
            <Toc :items="tocItems" />
          </div>
        </aside>
      </div>
      
      <div v-if="!article" class="text-center py-12 animate-fade-in">
        <p class="text-text-secondary text-lg">文章不存在</p>
        <router-link to="/" class="text-primary hover:underline mt-4 inline-block">
          返回首页
        </router-link>
      </div>
    </main>
    
    <BackToTop />
  </div>
</template>
