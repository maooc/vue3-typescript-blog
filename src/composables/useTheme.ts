import { ref, onMounted } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'blog-theme'

export function useTheme() {
  const theme = ref<Theme>('light')

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    localStorage.setItem(STORAGE_KEY, newTheme)
    updateDocumentClass(newTheme)
  }

  const toggleTheme = () => {
    const newTheme = theme.value === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  const updateDocumentClass = (currentTheme: Theme) => {
    if (currentTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  onMounted(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY) as Theme | null
    if (savedTheme) {
      setTheme(savedTheme)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark')
    }
  })

  return {
    theme,
    setTheme,
    toggleTheme
  }
}
