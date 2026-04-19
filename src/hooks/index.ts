// ===========================================
// Fluent Lite UI - Hooks
// ===========================================

import { ref, onMounted, onUnmounted, watch, type Ref } from 'vue'

/**
 * useToggle - 切换布尔值
 */
export function useToggle(initialValue = false): [Ref<boolean>, () => void] {
  const value = ref(initialValue)
  const toggle = () => {
    value.value = !value.value
  }
  return [value, toggle]
}

/**
 * useModelValue - 双向绑定
 */
export function useModelValue<T>(props: { modelValue?: T }, emit: (event: 'update:modelValue', value: T) => void): Ref<T> {
  const value = ref(props.modelValue) as Ref<T>
  
  watch(value, (newValue) => {
    emit('update:modelValue', newValue)
  })
  
  watch(() => props.modelValue, (newValue) => {
    if (newValue !== value.value) {
      value.value = newValue as T
    }
  })
  
  return value
}

/**
 * useClickOutside - 点击外部检测
 */
export function useClickOutside(elementRef: Ref<HTMLElement | undefined>, callback: () => void) {
  const handleClick = (event: MouseEvent) => {
    if (elementRef.value && !elementRef.value.contains(event.target as Node)) {
      callback()
    }
  }
  
  onMounted(() => {
    document.addEventListener('click', handleClick)
  })
  
  onUnmounted(() => {
    document.removeEventListener('click', handleClick)
  })
}

/**
 * useFocus - 焦点管理
 */
export function useFocus(elementRef: Ref<HTMLElement | undefined>) {
  const isFocused = ref(false)
  
  const handleFocus = () => {
    isFocused.value = true
  }
  
  const handleBlur = () => {
    isFocused.value = false
  }
  
  onMounted(() => {
    if (elementRef.value) {
      elementRef.value.addEventListener('focus', handleFocus)
      elementRef.value.addEventListener('blur', handleBlur)
    }
  })
  
  onUnmounted(() => {
    if (elementRef.value) {
      elementRef.value.removeEventListener('focus', handleFocus)
      elementRef.value.removeEventListener('blur', handleBlur)
    }
  })
  
  return {
    isFocused,
    focus: () => elementRef.value?.focus(),
    blur: () => elementRef.value?.blur()
  }
}

/**
 * useHover - 悬停状态
 */
export function useHover(elementRef: Ref<HTMLElement | undefined>) {
  const isHovered = ref(false)
  
  const handleMouseEnter = () => {
    isHovered.value = true
  }
  
  const handleMouseLeave = () => {
    isHovered.value = false
  }
  
  onMounted(() => {
    if (elementRef.value) {
      elementRef.value.addEventListener('mouseenter', handleMouseEnter)
      elementRef.value.addEventListener('mouseleave', handleMouseLeave)
    }
  })
  
  onUnmounted(() => {
    if (elementRef.value) {
      elementRef.value.removeEventListener('mouseenter', handleMouseEnter)
      elementRef.value.removeEventListener('mouseleave', handleMouseLeave)
    }
  })
  
  return isHovered
}

/**
 * useIntersectionObserver - 元素可见性检测
 */
export function useIntersectionObserver(
  elementRef: Ref<HTMLElement | undefined>,
  options?: IntersectionObserverInit
) {
  const isVisible = ref(false)
  
  const observer = new IntersectionObserver(
    ([entry]) => {
      isVisible.value = entry.isIntersecting
    },
    options
  )
  
  onMounted(() => {
    if (elementRef.value) {
      observer.observe(elementRef.value)
    }
  })
  
  onUnmounted(() => {
    observer.disconnect()
  })
  
  return isVisible
}

/**
 * useWindowSize - 窗口尺寸
 */
export function useWindowSize() {
  const width = ref(window.innerWidth)
  const height = ref(window.innerHeight)
  
  const handleResize = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }
  
  onMounted(() => {
    window.addEventListener('resize', handleResize)
  })
  
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })
  
  return { width, height }
}

/**
 * useDebounce - 防抖值
 */
export function useDebounce<T>(value: Ref<T>, delay: number): Ref<T> {
  const debouncedValue = ref(value.value) as Ref<T>
  
  let timer: ReturnType<typeof setTimeout>
  
  watch(value, (newValue) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)
  })
  
  return debouncedValue
}

/**
 * useThrottle - 节流值
 */
export function useThrottle<T>(value: Ref<T>, delay: number): Ref<T> {
  const throttledValue = ref(value.value) as Ref<T>
  let lastUpdate = 0
  
  watch(value, (newValue) => {
    const now = Date.now()
    if (now - lastUpdate >= delay) {
      throttledValue.value = newValue
      lastUpdate = now
    }
  })
  
  return throttledValue
}

/**
 * useLoading - 加载状态管理
 */
export function useLoading(initialState = false) {
  const loading = ref(initialState)
  
  const startLoading = () => {
    loading.value = true
  }
  
  const stopLoading = () => {
    loading.value = false
  }
  
  const withLoading = async <T>(fn: () => Promise<T>): Promise<T> => {
    startLoading()
    try {
      return await fn()
    } finally {
      stopLoading()
    }
  }
  
  return {
    loading,
    startLoading,
    stopLoading,
    withLoading
  }
}

/**
 * useKeyboard - 键盘事件
 */
export function useKeyboard(keys: string[], callback: (event: KeyboardEvent) => void) {
  const handleKeydown = (event: KeyboardEvent) => {
    if (keys.includes(event.key)) {
      callback(event)
    }
  }
  
  onMounted(() => {
    document.addEventListener('keydown', handleKeydown)
  })
  
  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })
}