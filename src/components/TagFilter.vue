<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  tags: string[]
  selectedTag: string | null
}>()

const emit = defineEmits<{
  (e: 'select', tag: string | null): void
}>()

const allTags = computed(() => ['全部', ...props.tags])
</script>

<template>
  <div class="bg-card rounded-lg shadow-sm border border-border p-4">
    <h3 class="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wider">
      标签分类
    </h3>
    <div class="flex flex-wrap gap-2">
      <button
        v-for="tag in allTags"
        :key="tag"
        @click="emit('select', tag === '全部' ? null : tag)"
        :class="[
          'px-3 py-1.5 text-sm rounded-full transition-all duration-200',
          (tag === '全部' && !selectedTag) || tag === selectedTag
            ? 'bg-primary text-white shadow-sm'
            : 'bg-gray-100 text-text-secondary hover:bg-secondary hover:text-white'
        ]"
      >
        {{ tag }}
      </button>
    </div>
  </div>
</template>
