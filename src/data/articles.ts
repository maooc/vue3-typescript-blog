import type { Article } from '@/types'

export const articles: Article[] = [
  {
    id: 1,
    title: 'Vue 3 组合式 API 完全指南',
    date: '2025-03-15',
    summary: '深入探索 Vue 3 的组合式 API，从响应式系统到生命周期钩子，全面掌握现代 Vue 开发。',
    content: `Vue 3 引入的组合式 API 是近年来最重大的更新之一。它提供了一种更灵活、更可复用的代码组织方式。

## 为什么选择组合式 API？

传统的选项式 API 在处理复杂组件时可能会遇到一些问题：
- 相关逻辑分散在不同的选项中
- 难以提取和复用逻辑
- 类型推断不够完善

组合式 API 通过 **setup 函数** 解决了这些问题。

## 核心 API

### ref 和 reactive

\`\`\`typescript
import { ref, reactive } from 'vue'

// 用于基本类型
const count = ref(0)

// 用于对象
const state = reactive({
  name: 'Vue',
  version: 3
})
\`\`\`

### computed 和 watch

\`\`\`typescript
const doubled = computed(() => count.value * 2)

watch(count, (newVal, oldVal) => {
  console.log(\`计数从 \${oldVal} 变为 \${newVal}\`)
})
\`\`\`

## 生命周期钩子

在 setup 中可以使用对应的生命周期钩子：

- onMounted
- onUpdated
- onUnmounted
- 等等...

组合式 API 让代码组织更加清晰，是现代 Vue 开发的推荐方式。`,
    tags: ['Vue', '前端', '教程']
  },
  {
    id: 2,
    title: 'TypeScript 进阶：类型系统详解',
    date: '2025-03-10',
    summary: '深入理解 TypeScript 的类型系统，包括联合类型、交叉类型、泛型等高级特性。',
    content: `TypeScript 为 JavaScript 添加了强大的类型系统，让我们能编写更可靠的代码。

## 基本类型

TypeScript 支持所有 JavaScript 基本类型，并添加了类型注解：

\`\`\`typescript
let name: string = 'Alice'
let age: number = 25
let isActive: boolean = true
\`\`\`

## 高级类型

### 联合类型

\`\`\`typescript
function format(value: string | number): string {
  return value.toString()
}
\`\`\`

### 交叉类型

\`\`\`typescript
interface Person {
  name: string
}

interface Employee {
  companyId: string
}

type EmployeePerson = Person & Employee
\`\`\`

### 泛型

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg
}

const result = identity<string>('hello')
\`\`\`

## 类型守卫

使用 typeof、instanceof 或自定义类型守卫来收窄类型：

\`\`\`typescript
function isString(value: unknown): value is string {
  return typeof value === 'string'
}
\`\`\`

掌握这些类型系统特性，能让你的 TypeScript 代码更加类型安全。`,
    tags: ['TypeScript', '前端', '教程']
  },
  {
    id: 3,
    title: 'Tailwind CSS 实战技巧',
    date: '2025-03-05',
    summary: '分享 Tailwind CSS 的实用技巧，让你的样式开发更加高效。',
    content: `Tailwind CSS 是一个功能类优先的 CSS 框架，可以快速构建现代界面。

## 核心概念

Tailwind 的核心思想是使用工具类组合构建 UI，而不是编写自定义 CSS。

\`\`\`html
<div class="flex items-center justify-between p-4 bg-white rounded-lg shadow">
  <h1 class="text-xl font-bold text-gray-800">Hello</h1>
</div>
\`\`\`

## 响应式设计

使用断点前缀实现响应式：

\`\`\`html
<!-- 移动端默认，桌面端使用 md: -->
<div class="flex flex-col md:flex-row">
  内容
</div>
\`\`\`

## 自定义配置

在 tailwind.config.js 中扩展主题：

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: '#3B82F6'
      }
    }
  }
}
\`\`\`

## 实用技巧

1. 使用 @apply 提取重复样式
2. 使用 JIT 模式获得最佳开发体验
3. 合理使用组选择器（group-*）

Tailwind CSS 能极大提升样式开发效率。`,
    tags: ['CSS', '前端', '教程']
  },
  {
    id: 4,
    title: '构建高效的 Vue 3 项目结构',
    date: '2025-02-28',
    summary: '探讨如何组织大型 Vue 3 项目的代码结构，提升可维护性和开发效率。',
    content: `随着项目规模增长，良好的代码结构变得越来越重要。

## 推荐的项目结构

\`\`\`
src/
├── components/     # 通用组件
├── views/          # 页面组件
├── composables/    # 组合式函数
├── router/         # 路由配置
├── types/          # TypeScript 类型
├── utils/          # 工具函数
└── assets/         # 静态资源
\`\`\`

## 组件组织

按功能或模块组织组件：

\`\`\`
components/
├── common/         # 通用组件
├── layout/         # 布局组件
└── features/       # 功能组件
    ├── user/
    └── post/
\`\`\`

## 组合式函数

将可复用逻辑提取为组合式函数：

\`\`\`typescript
// composables/useCounter.ts
import { ref } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  const increment = () => count.value++
  const decrement = () => count.value--
  
  return { count, increment, decrement }
}
\`\`\`

## 最佳实践

1. 保持组件单一职责
2. 使用 TypeScript 定义类型
3. 合理拆分页面和组件
4. 建立统一的命名规范

良好的项目结构是长期维护的基础。`,
    tags: ['Vue', '架构', '教程']
  },
  {
    id: 5,
    title: '前端性能优化实战',
    date: '2025-02-20',
    summary: '从前端角度出发，探讨常见的性能优化策略和实践方法。',
    content: `性能是用户体验的关键因素。本文分享前端性能优化的实用策略。

## 加载优化

### 代码分割

使用动态导入实现按需加载：

\`\`\`typescript
const AsyncComponent = defineAsyncComponent(() =>
  import('./HeavyComponent.vue')
)
\`\`\`

### 资源优化

- 压缩 CSS 和 JavaScript
- 使用 WebP 格式图片
- 启用 Gzip/Brotli 压缩

## 渲染优化

### 减少重排重绘

\`\`\`javascript
// 不好：多次触发布局
element.style.width = '100px'
element.style.height = '100px'

// 好：使用 CSS 类
element.classList.add('expanded')
\`\`\`

### 虚拟列表

处理大量数据时使用虚拟滚动：

\`\`\`typescript
import { useVirtualList } from '@vueuse/core'

const { list, containerProps, wrapperProps } = useVirtualList(
  items,
  { itemHeight: 50 }
)
\`\`\`

## 运行时优化

1. 使用 keep-alive 缓存组件
2. 合理使用 computed 和 memo
3. 避免不必要的响应式追踪

性能优化是一个持续的过程，需要不断监控和改进。`,
    tags: ['性能', '前端', '教程']
  }
]
