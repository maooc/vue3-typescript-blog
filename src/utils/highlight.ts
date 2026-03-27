import hljs from 'highlight.js/lib/core'

// 导入常用语言
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import vue from 'highlight.js/lib/languages/xml' // Vue 使用 XML 高亮
import css from 'highlight.js/lib/languages/css'
import scss from 'highlight.js/lib/languages/scss'
import html from 'highlight.js/lib/languages/xml'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
import python from 'highlight.js/lib/languages/python'
import java from 'highlight.js/lib/languages/java'
import go from 'highlight.js/lib/languages/go'
import rust from 'highlight.js/lib/languages/rust'
import sql from 'highlight.js/lib/languages/sql'
import yaml from 'highlight.js/lib/languages/yaml'
import markdown from 'highlight.js/lib/languages/markdown'
import dockerfile from 'highlight.js/lib/languages/dockerfile'

// 注册语言
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('ts', typescript)
hljs.registerLanguage('vue', vue)
hljs.registerLanguage('css', css)
hljs.registerLanguage('scss', scss)
hljs.registerLanguage('sass', scss)
hljs.registerLanguage('html', html)
hljs.registerLanguage('xml', html)
hljs.registerLanguage('json', json)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('sh', bash)
hljs.registerLanguage('shell', bash)
hljs.registerLanguage('python', python)
hljs.registerLanguage('py', python)
hljs.registerLanguage('java', java)
hljs.registerLanguage('go', go)
hljs.registerLanguage('golang', go)
hljs.registerLanguage('rust', rust)
hljs.registerLanguage('rs', rust)
hljs.registerLanguage('sql', sql)
hljs.registerLanguage('yaml', yaml)
hljs.registerLanguage('yml', yaml)
hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('md', markdown)
hljs.registerLanguage('dockerfile', dockerfile)

export default hljs

// 支持的语言列表
export const supportedLanguages = [
  'javascript', 'js',
  'typescript', 'ts',
  'vue',
  'css', 'scss', 'sass',
  'html', 'xml',
  'json',
  'bash', 'sh', 'shell',
  'python', 'py',
  'java',
  'go', 'golang',
  'rust', 'rs',
  'sql',
  'yaml', 'yml',
  'markdown', 'md',
  'dockerfile'
]

// 获取语言显示名称
export function getLanguageLabel(lang: string): string {
  const labelMap: Record<string, string> = {
    'js': 'JavaScript',
    'javascript': 'JavaScript',
    'ts': 'TypeScript',
    'typescript': 'TypeScript',
    'vue': 'Vue',
    'css': 'CSS',
    'scss': 'SCSS',
    'sass': 'Sass',
    'html': 'HTML',
    'xml': 'XML',
    'json': 'JSON',
    'bash': 'Bash',
    'sh': 'Shell',
    'shell': 'Shell',
    'py': 'Python',
    'python': 'Python',
    'java': 'Java',
    'go': 'Go',
    'golang': 'Go',
    'rs': 'Rust',
    'rust': 'Rust',
    'sql': 'SQL',
    'yaml': 'YAML',
    'yml': 'YAML',
    'md': 'Markdown',
    'markdown': 'Markdown',
    'dockerfile': 'Dockerfile'
  }
  return labelMap[lang.toLowerCase()] || lang.toUpperCase()
}
