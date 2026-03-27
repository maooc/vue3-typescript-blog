import { ref, onMounted, onUnmounted } from 'vue'

export interface TOCItem {
  id: string
  text: string
  level: number
}

export function useTOC(contentRef: { value: HTMLElement | null }) {
  const tocItems = ref<TOCItem[]>([])
  const activeId = ref<string>('')

  const generateTOC = () => {
    if (!contentRef.value) return

    const headings = contentRef.value.querySelectorAll('h2, h3, h4')
    const items: TOCItem[] = []

    headings.forEach((heading, index) => {
      const id = `heading-${index}`
      heading.id = id
      items.push({
        id,
        text: heading.textContent || '',
        level: parseInt(heading.tagName.charAt(1))
      })
    })

    tocItems.value = items
  }

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const observerCallback = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activeId.value = entry.target.id
      }
    })
  }

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    generateTOC()

    observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0
    })

    tocItems.value.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer?.observe(element)
      }
    })
  })

  onUnmounted(() => {
    if (observer) {
      observer.disconnect()
    }
  })

  return {
    tocItems,
    activeId,
    scrollToHeading,
    generateTOC
  }
}
