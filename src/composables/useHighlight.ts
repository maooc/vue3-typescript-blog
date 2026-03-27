import { onMounted, nextTick } from 'vue'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'

export function useHighlight(contentRef: { value: HTMLElement | null }) {
  const highlightCode = async () => {
    await nextTick()
    if (!contentRef.value) return

    const codeBlocks = contentRef.value.querySelectorAll('pre code')
    codeBlocks.forEach((block) => {
      hljs.highlightElement(block as HTMLElement)
    })
  }

  onMounted(() => {
    highlightCode()
  })

  return {
    highlightCode
  }
}
