<template>
  <Transition name="fl-message-fade" @after-leave="onAfterLeave">
    <div v-if="visible" :class="messageClass" @click="handleClick">
      <span class="fl-message__icon">
        <svg v-if="type === 'success'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 12l3 3 5-6" stroke-linecap="round"/>
        </svg>
        <svg v-else-if="type === 'warning'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 8v4M12 16h.01" stroke-linecap="round"/>
        </svg>
        <svg v-else-if="type === 'danger'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
        </svg>
        <svg v-else-if="type === 'info'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 16v-4M12 8h.01" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="fl-message__content">{{ message }}</span>
      <span v-if="showClose" class="fl-message__close" @click.stop="close">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
        </svg>
      </span>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import type { MessageProps, MessageType } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<MessageProps>(), {
  message: '',
  type: 'info',
  duration: 3000,
  showClose: false,
  center: true,
  offset: 20
})

const emit = defineEmits<{
  close: []
  destroy: []
}>()

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

const messageClass = computed(() => {
  return classNames(
    'fl-message',
    `fl-message--${props.type}`,
    props.center && 'fl-message--center'
  )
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

const handleClick = () => {
  if (props.showClose) return
  close()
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