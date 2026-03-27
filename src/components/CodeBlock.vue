<script setup lang="ts">
import { ref, onMounted } from 'vue'
import hljs from '@/utils/highlight'
import { getLanguageLabel } from '@/utils/highlight'

const props = defineProps<{
  code: string
  language?: string
}>()

const copied = ref(false)
const codeRef = ref<HTMLElement | null>(null)

const displayLanguage = getLanguageLabel(props.language || 'plaintext')

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('复制失败:', err)
  }
}

onMounted(() => {
  if (codeRef.value) {
    hljs.highlightElement(codeRef.value)
  }
})
</script>

<template>
  <div class="code-block-wrapper relative group my-4">
    <!-- 语言标签和复制按钮 -->
    <div class="code-header flex items-center justify-between px-4 py-2 bg-gray-800 dark:bg-gray-900 rounded-t-lg border-b border-gray-700">
      <span class="text-xs text-gray-400 font-mono">{{ displayLanguage }}</span>
      <button
        @click="copyCode"
        class="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors duration-200"
        :title="copied ? '已复制' : '复制代码'"
      >
        <svg
          v-if="!copied"
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
        <svg
          v-else
          class="w-4 h-4 text-green-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span>{{ copied ? '已复制' : '复制' }}</span>
      </button>
    </div>
    
    <!-- 代码内容 -->
    <pre class="!mt-0 !rounded-t-none !rounded-b-lg"><code
      ref="codeRef"
      :class="`language-${language || 'plaintext'}`"
      class="hljs"
    >{{ code }}</code></pre>
  </div>
</template>

<style scoped>
.code-block-wrapper {
  overflow: hidden;
}

pre {
  margin: 0;
  padding: 1rem;
  background-color: #1f2937;
  overflow-x: auto;
}

.dark pre {
  background-color: #111827;
}

code {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.875rem;
  line-height: 1.7;
}

:deep(.hljs) {
  background: transparent;
  padding: 0;
}
</style>
