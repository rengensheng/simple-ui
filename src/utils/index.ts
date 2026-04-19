// ===========================================
// Fluent Lite UI - 工具函数
// ===========================================

// 生成唯一 ID
let idCounter = 0
export function generateId(prefix = 'fl'): string {
  return `${prefix}-${++idCounter}`
}

// 类名合并
export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

// 防抖
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>
  return function (this: unknown, ...args: Parameters<T>) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

// 节流
export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0
  return function (this: unknown, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      fn.apply(this, args)
    }
  }
}

// 是否是空值
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

// 转换单位
export function addUnit(value: string | number | undefined, unit = 'px'): string | undefined {
  if (value === undefined || value === null) return undefined
  if (typeof value === 'number' || /^\d+$/.test(String(value))) {
    return `${value}${unit}`
  }
  return String(value)
}

// 是否在浏览器环境
export const isBrowser = typeof window !== 'undefined'

// 获取滚动位置
export function getScrollTop(el: Element | Window): number {
  if (el === window) {
    return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
  }
  return (el as Element).scrollTop
}

// 判断元素是否可见
export function isVisible(el: HTMLElement): boolean {
  if (!el) return false
  const rect = el.getBoundingClientRect()
  return (
    rect.top < window.innerHeight &&
    rect.bottom > 0 &&
    rect.left < window.innerWidth &&
    rect.right > 0
  )
}

// 深拷贝
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (Array.isArray(obj)) return obj.map((item) => deepClone(item)) as unknown as T
  const cloned = {} as T
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key])
    }
  }
  return cloned
}

// 合并对象
export function merge<T extends Record<string, unknown>>(target: T, ...sources: Partial<T>[]): T {
  const result = { ...target }
  sources.forEach((source) => {
    if (source) {
      Object.keys(source).forEach((key) => {
        const value = source[key as keyof T]
        if (value !== undefined) {
          result[key as keyof T] = value as T[keyof T]
        }
      })
    }
  })
  return result
}