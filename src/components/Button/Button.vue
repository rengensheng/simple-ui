<template>
  <button
    :class="buttonClass"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <span v-if="loading" class="fl-btn__loading">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
      </svg>
    </span>
    <span v-if="icon && iconPosition === 'left' && !loading" class="fl-btn__icon fl-btn__icon--left">
      <component :is="icon" v-if="icon" />
    </span>
    <span class="fl-btn__text">
      <slot />
    </span>
    <span v-if="icon && iconPosition === 'right'" class="fl-btn__icon fl-btn__icon--right">
      <component :is="icon" v-if="icon" />
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed, type VNode } from 'vue'
import type { ButtonProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'primary',
  size: 'lg',
  disabled: false,
  loading: false,
  block: false,
  iconPosition: 'left'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonClass = computed(() => {
  return classNames(
    'fl-btn',
    `fl-btn--${props.type}`,
    `fl-btn--${props.size}`,
    props.disabled && 'fl-btn--disabled',
    props.loading && 'fl-btn--loading',
    props.block && 'fl-btn--block'
  )
})

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>