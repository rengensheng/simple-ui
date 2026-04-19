<template>
  <span :class="avatarClass" :style="avatarStyle">
    <img v-if="src" :src="src" :alt="alt" :class="['fl-avatar__image', `fl-avatar__image--${fit}`]" @error="handleError" />
    <span v-else-if="$slots.icon" class="fl-avatar__icon">
      <slot name="icon" />
    </span>
    <span v-else-if="$slots.default" class="fl-avatar__text">
      <slot />
    </span>
    <span v-else class="fl-avatar__icon">
      <svg viewBox="0 0 24 24" width="60%" height="60%" fill="none" stroke="currentColor" stroke-width="1.5">
        <circle cx="12" cy="8" r="4"/>
        <path d="M20 21a8 8 0 1 0-16 0"/>
      </svg>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { AvatarProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<AvatarProps>(), {
  src: '',
  alt: '',
  size: 'md',
  shape: 'circle',
  fit: 'cover'
})

const emit = defineEmits<{
  error: [event: Event]
}>()

const hasError = ref(false)

const avatarClass = computed(() => {
  return classNames(
    'fl-avatar',
    typeof props.size === 'string' && `fl-avatar--${props.size}`,
    `fl-avatar--${props.shape}`
  )
})

const avatarStyle = computed(() => {
  if (typeof props.size === 'number') {
    return {
      width: addUnit(props.size),
      height: addUnit(props.size)
    }
  }
  return {}
})

const handleError = (event: Event) => {
  hasError.value = true
  emit('error', event)
}
</script>