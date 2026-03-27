import { ref } from 'vue'
import Prism from 'prismjs'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-css'
import 'prismjs/components/prism-markup'
import 'prismjs/themes/prism-tomorrow.css'

export interface TOCItem {
  id: string
  text: string
  level: number
}

export interface ContentStats {
  wordCount: number
  charCount: number
  readingTime: number
}

export function useContentProcessor(content: string) {
  const processedContent = ref('')
  const toc = ref<TOCItem[]>([])
  const stats = ref<ContentStats>({
    wordCount: 0,
    charCount: 0,
    readingTime: 0,
  })

  const generateId = (text: string, index: number): string => {
    return `heading-${text.replace(/\s+/g, '-').toLowerCase()}-${index}`
  }

  const calculateStats = (text: string) => {
    const cleanText = text
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`[^`]+`/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/[#*`\[\]()]/g, '')
      .trim()

    const chineseChars = (cleanText.match(/[\u4e00-\u9fa5]/g) || []).length
    const englishWords = (cleanText.match(/[a-zA-Z]+/g) || []).length
    const totalWords = chineseChars + Math.ceil(englishWords * 0.5)

    return {
      wordCount: totalWords,
      charCount: cleanText.length,
      readingTime: Math.ceil(totalWords / 300) || 1,
    }
  }

  const processContent = () => {
    let html = content
    const headings: TOCItem[] = []
    let headingIndex = 0

    html = html.replace(/^## (.*$)/gm, (_, text) => {
      const id = generateId(text, headingIndex++)
      headings.push({ id, text, level: 2 })
      return `<h2 id="${id}" class="scroll-mt-24">${text}</h2>`
    })

    html = html.replace(/^### (.*$)/gm, (_, text) => {
      const id = generateId(text, headingIndex++)
      headings.push({ id, text, level: 3 })
      return `<h3 id="${id}" class="scroll-mt-24">${text}</h3>`
    })

    html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
      const language = lang || 'text'
      let highlighted = code
      try {
        const grammar = Prism.languages[language] || Prism.languages.text
        highlighted = Prism.highlight(code, grammar, language)
      } catch (e) {
        console.warn(`Prism highlighting failed for language: ${language}`)
      }
      return `<pre class="language-${language}"><code class="language-${language}">${highlighted}</code></pre>`
    })

    html = html.replace(/`(.*?)`/g, '<code>$1</code>')
    html = html.replace(/\n\n/g, '</p><p>')

    if (html && !html.startsWith('<p') && !html.startsWith('<h')) {
      html = '<p>' + html + '</p>'
    }

    processedContent.value = html
    toc.value = headings
    stats.value = calculateStats(content)
  }

  processContent()

  return {
    processedContent,
    toc,
    stats,
  }
}
