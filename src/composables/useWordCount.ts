import { computed } from 'vue'

export function useWordCount(content: string) {
  const wordCount = computed(() => {
    // 移除 Markdown 标记和代码块
    const cleanContent = content
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`[^`]*`/g, '')
      .replace(/[#*\[\]()\-_>]/g, '')
      .trim()

    // 中文字符计数
    const chineseChars = (cleanContent.match(/[\u4e00-\u9fa5]/g) || []).length
    // 英文单词计数
    const englishWords = (cleanContent.match(/[a-zA-Z]+/g) || []).length

    return chineseChars + englishWords
  })

  const readingTime = computed(() => {
    // 假设平均阅读速度：中文 300 字/分钟，英文 200 词/分钟
    const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length
    const englishWords = (content.match(/[a-zA-Z]+/g) || []).length

    const chineseTime = chineseChars / 300
    const englishTime = englishWords / 200
    const totalMinutes = chineseTime + englishTime

    return Math.max(1, Math.ceil(totalMinutes))
  })

  return {
    wordCount,
    readingTime
  }
}
