import { ref, onMounted, onUnmounted } from 'vue'

export function useBackToTop(threshold = 300) {
  const showBackToTop = ref(false)

  const handleScroll = () => {
    showBackToTop.value = window.scrollY > threshold
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    showBackToTop,
    scrollToTop
  }
}
