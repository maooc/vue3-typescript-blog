<script setup lang="ts">
import { ref, computed, watch, nextTick, h, render } from 'vue'
import { useRoute } from 'vue-router'
import { articles } from '@/data/articles'
import type { Article } from '@/types'
import NavBar from '@/components/NavBar.vue'
import TableOfContents from '@/components/TableOfContents.vue'
import BackToTop from '@/components/BackToTop.vue'
import SkeletonArticle from '@/components/SkeletonArticle.vue'
import CodeBlock from '@/components/CodeBlock.vue'
import { useTOC } from '@/composables/useTOC'
import { useWordCount } from '@/composables/useWordCount'
import hljs from '@/utils/highlight'

const route = useRoute()
const articleId = computed(() => Number(route.params.id))
const loading = ref(true)
const contentRef = ref<HTMLElement | null>(null)

const article = computed<Article | undefined>(() => 
  articles.find(a => a.id === articleId.value)
)

const { wordCount, readingTime } = useWordCount(article.value?.content || '')

const { tocItems, activeId, scrollToHeading, generateTOC } = useTOC(contentRef)

// 处理代码块的函数
const processCodeBlocks = (content: string): string => {
  // 先处理代码块，保留语言标识
  return content.replace(/```(\w+)?\n([\s\S]*?)```/g, (_match, lang, code) => {
    const language = lang || 'plaintext'
    // 转义 HTML 特殊字符
    const escapedCode = escapeHtml(code)
    return `<div class="code-block-container" data-language="${language}" data-code="${encodeURIComponent(code)}"><pre><code class="language-${language}">${escapedCode}</code></pre></div>`
  })
}

const formattedContent = computed(() => {
  if (!article.value) return ''
  
  let content = article.value.content
  
  // 处理代码块
  content = processCodeBlocks(content)
  
  // 处理其他 Markdown
  content = content
    .replace(/## (.*)/g, '<h2>$1</h2>')
    .replace(/### (.*)/g, '<h3>$1</h3>')
    .replace(/`([^`]*?)`/g, '<code>$1</code>')
    .replace(/\n\n/g, '</p><p>')
  
  // 包裹段落
  content = '<p>' + content + '</p>'
  
  return content
})

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// 渲染代码块组件
const renderCodeBlocks = async () => {
  await nextTick()
  if (!contentRef.value) return
  
  const containers = contentRef.value.querySelectorAll('.code-block-container')
  
  containers.forEach((container) => {
    const language = container.getAttribute('data-language') || 'plaintext'
    const code = decodeURIComponent(container.getAttribute('data-code') || '')
    
    // 创建 CodeBlock 组件的 vnode
    const vnode = h(CodeBlock, {
      code,
      language
    })
    
    // 渲染到容器
    render(vnode, container as HTMLElement)
  })
}

// 高亮行内代码
const highlightInlineCode = async () => {
  await nextTick()
  if (!contentRef.value) return
  
  // 高亮代码块
  const codeBlocks = contentRef.value.querySelectorAll('pre code')
  codeBlocks.forEach((block) => {
    if (!block.closest('.code-block-container')) {
      hljs.highlightElement(block as HTMLElement)
    }
  })
}

// 模拟加载延迟
watch(articleId, async () => {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 300))
  loading.value = false
  await nextTick()
  generateTOC()
  await renderCodeBlocks()
  await highlightInlineCode()
}, { immediate: true })

// 监听内容变化重新渲染
watch(formattedContent, async () => {
  await nextTick()
  await renderCodeBlocks()
  await highlightInlineCode()
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <NavBar />
    
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- 左侧内容 -->
        <div class="flex-1 min-w-0">
          <router-link 
            to="/" 
            class="inline-flex items-center text-primary hover:text-secondary mb-6 transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            返回首页
          </router-link>
          
          <!-- 骨架屏 -->
          <SkeletonArticle v-if="loading" />
          
          <article v-else-if="article" class="bg-card rounded-lg shadow-sm border border-border p-6 sm:p-10">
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
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {{ wordCount }} 字
                </div>
                
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  预计阅读 {{ readingTime }} 分钟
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
              ref="contentRef"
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
        </div>
        
        <!-- 右侧目录 -->
        <aside class="lg:w-64 flex-shrink-0">
          <div class="lg:sticky lg:top-24 space-y-6">
            <TableOfContents 
              :items="tocItems" 
              :active-id="activeId"
              @select="scrollToHeading"
            />
          </div>
        </aside>
      </div>
    </main>
    
    <BackToTop />
  </div>
</template>
