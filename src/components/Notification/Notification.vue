<template>
  <Transition name="fl-notification-slide" @after-leave="onAfterLeave">
    <div v-if="visible" :class="notificationClass" :style="notificationStyle">
      <div class="fl-notification__header">
        <span class="fl-notification__icon">
          <svg v-if="type === 'success'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 12l3 3 5-6" stroke-linecap="round"/>
          </svg>
          <svg v-else-if="type === 'warning'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 22h20L12 2z"/>
            <path d="M12 10v4M12 16h.01" stroke-linecap="round"/>
          </svg>
          <svg v-else-if="type === 'danger'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 16v-4M12 8h.01" stroke-linecap="round"/>
          </svg>
        </span>
        <h4 class="fl-notification__title">{{ title }}</h4>
        <span class="fl-notification__close" @click.stop="close">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
          </svg>
        </span>
      </div>
      <div v-if="message" class="fl-notification__content">
        {{ message }}
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import type { NotificationProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<NotificationProps>(), {
  title: '',
  message: '',
  type: 'info',
  duration: 4500,
  position: 'top-right',
  offset: 20,
  showClose: true
})

const emit = defineEmits<{
  close: []
  destroy: []
}>()

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

const notificationClass = computed(() => {
  return classNames(
    'fl-notification',
    `fl-notification--${props.type}`,
    `fl-notification--${props.position}`
  )
})

const notificationStyle = computed(() => {
  const horizontal = props.position.includes('right') ? 'right' : 'left'
  const vertical = props.position.includes('top') ? 'top' : 'bottom'
  return {
    [horizontal]: addUnit(20),
    [vertical]: addUnit(props.offset)
  }
})

const startTimer = () => {
  if (props.duration > 0) {
    timer = setTimeout(() => {
      close()
    }, props.duration)
  }
}

const clearTimer = () => {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

const close = () => {
  visible.value = false
  clearTimer()
  emit('close')
}

const onAfterLeave = () => {
  emit('destroy')
}

onMounted(() => {
  visible.value = true
  startTimer()
})

onBeforeUnmount(() => {
  clearTimer()
})

defineExpose({
  close
})
</script>