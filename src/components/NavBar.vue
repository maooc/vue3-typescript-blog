<script setup lang="ts">
import { ref } from 'vue'
import { useTheme } from '@/composables/useTheme'

const links = [
  { name: '首页', path: '/' }
]

const isMenuOpen = ref(false)
const { theme, toggleTheme } = useTheme()
</script>

<template>
  <nav class="bg-primary text-white shadow-md transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <router-link to="/" class="text-xl font-bold tracking-wide">
          墨 · 记
        </router-link>
        
        <div class="hidden md:flex items-center space-x-8">
          <router-link 
            v-for="link in links" 
            :key="link.path"
            :to="link.path"
            class="hover:text-accent transition-colors duration-200"
            active-class="text-accent"
          >
            {{ link.name }}
          </router-link>
          <button
            @click="toggleTheme"
            class="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
            :title="theme === 'light' ? '切换到暗色模式' : '切换到亮色模式'"
          >
            <svg v-if="theme === 'light'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>
        </div>

        <div class="flex items-center md:hidden">
          <button
            @click="toggleTheme"
            class="p-2 rounded-lg hover:bg-white/10 transition-colors duration-200 mr-2"
          >
            <svg v-if="theme === 'light'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </button>
          <button 
            class="p-2"
            @click="isMenuOpen = !isMenuOpen"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                v-if="!isMenuOpen"
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path 
                v-else
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <div v-if="isMenuOpen" class="md:hidden pb-4">
        <router-link 
          v-for="link in links" 
          :key="link.path"
          :to="link.path"
          class="block py-2 hover:text-accent transition-colors duration-200"
          @click="isMenuOpen = false"
        >
          {{ link.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>
