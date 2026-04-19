<template>
  <span :class="badgeClass">
    <slot>{{ displayValue }}</slot>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BadgeProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<BadgeProps>(), {
  type: 'default',
  size: 'md',
  dot: false,
  value: '',
  max: 99
})

const badgeClass = computed(() => {
  return classNames(
    'fl-badge',
    `fl-badge--${props.type}`,
    `fl-badge--${props.size}`,
    props.dot && 'fl-badge--dot'
  )
})

const displayValue = computed(() => {
  if (props.dot) return ''
  if (typeof props.value === 'number' && props.max && props.value > props.max) {
    return `${props.max}+`
  }
  return props.value
})
</script>