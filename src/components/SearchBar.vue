<script setup lang="ts">
import { ref, watch } from 'vue'

const emit = defineEmits<{
  (e: 'search', keyword: string): void
}>()

const keyword = ref('')
const isFocused = ref(false)

watch(keyword, (newVal) => {
  emit('search', newVal.trim())
})

const clear = () => {
  keyword.value = ''
  emit('search', '')
}
</script>

<template>
  <div class="relative">
    <div 
      class="flex items-center bg-card dark:bg-card-dark border border-border dark:border-border-dark rounded-lg transition-all duration-200"
      :class="{ 'ring-2 ring-primary/30': isFocused }"
    >
      <svg class="w-5 h-5 text-text-secondary dark:text-text-secondary-dark ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        v-model="keyword"
        type="text"
        placeholder="搜索文章标题或内容..."
        class="flex-1 px-3 py-2.5 bg-transparent text-text-primary dark:text-text-primary-dark placeholder-text-secondary dark:placeholder-text-secondary-dark outline-none transition-colors duration-200"
        @focus="isFocused = true"
        @blur="isFocused = false"
      />
      <button
        v-if="keyword"
        @click="clear"
        class="p-2 mr-1 text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark transition-colors duration-200"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
</template>
