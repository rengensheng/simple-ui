<template>
  <div v-if="visible" :class="alertClass" role="alert">
    <span v-if="showIcon" class="fl-alert__icon">
      <svg v-if="type === 'info'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 16v-4M12 8h.01"/>
      </svg>
      <svg v-else-if="type === 'success'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
      <svg v-else-if="type === 'warning'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
      <svg v-else-if="type === 'danger'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
      </svg>
    </span>
    <div class="fl-alert__content">
      <div v-if="title" class="fl-alert__title">{{ title }}</div>
      <div class="fl-alert__description">
        <slot />
      </div>
    </div>
    <span v-if="closable" class="fl-alert__close" @click="handleClose">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
      </svg>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { AlertProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<AlertProps>(), {
  type: 'info',
  closable: false,
  showIcon: true,
  center: false
})

const emit = defineEmits<{
  close: []
}>()

const visible = ref(true)

const alertClass = computed(() => {
  return classNames(
    'fl-alert',
    `fl-alert--${props.type}`,
    props.center && 'fl-alert--center',
    !props.showIcon && 'fl-alert--no-icon'
  )
})

const handleClose = () => {
  visible.value = false
  emit('close')
}
</script>