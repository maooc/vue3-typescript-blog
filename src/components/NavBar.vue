<script setup lang="ts">
import { ref } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

const links = [
  { name: '首页', path: '/' }
]

const isMenuOpen = ref(false)
</script>

<template>
  <nav class="bg-primary text-white shadow-md sticky top-0 z-40">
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
          <ThemeToggle />
        </div>

        <div class="flex items-center md:hidden">
          <ThemeToggle class="mr-2" />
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
