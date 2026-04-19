<template>
  <div :class="progressClass">
    <div v-if="type === 'line'" class="fl-progress__track">
      <div class="fl-progress__bar" :style="barStyle" />
    </div>
    <div v-else-if="type === 'circle'" class="fl-progress__circle" :style="{ width: `${width}px`, height: `${width}px` }">
      <svg viewBox="0 0 100 100">
        <path
          class="fl-progress__circle-track"
          d="M 50 50 m 0 -45 a 45 45 0 1 1 0 90 a 45 45 0 1 1 0 -90"
          stroke="var(--fl-gray-200)"
          :stroke-width="strokeWidth"
          fill="none"
        />
        <path
          class="fl-progress__circle-bar"
          d="M 50 50 m 0 -45 a 45 45 0 1 1 0 90 a 45 45 0 1 1 0 -90"
          :stroke="computedColor"
          stroke-linecap="round"
          :stroke-width="strokeWidth"
          fill="none"
          :style="circlePathStyle"
        />
      </svg>
      <div class="fl-progress__text">
        <slot name="text">
          {{ percentage }}%
        </slot>
      </div>
    </div>
    <div v-if="showText && type === 'line'" class="fl-progress__text">
      <slot name="text">{{ percentage }}%</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ProgressProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<ProgressProps>(), {
  percentage: 0,
  type: 'line',
  strokeWidth: 8,
  strokeLinecap: 'round',
  status: undefined,
  showText: true,
  width: 120
})

const progressClass = computed(() => {
  return classNames(
    'fl-progress',
    `fl-progress--${props.type}`,
    props.status && `fl-progress--${props.status}`
  )
})

const computedColor = computed(() => {
  if (props.status === 'success') return 'var(--fl-success-500)'
  if (props.status === 'warning') return 'var(--fl-warning-500)'
  if (props.status === 'danger') return 'var(--fl-danger-500)'
  if (typeof props.color === 'function') return props.color(props.percentage)
  return props.color || 'var(--fl-primary-500)'
})

const barStyle = computed(() => {
  return {
    width: `${Math.min(100, Math.max(0, props.percentage))}%`,
    backgroundColor: computedColor.value
  }
})

const circlePathStyle = computed(() => {
  const radius = 45
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (props.percentage / 100) * circumference
  return {
    strokeDasharray: `${circumference} ${circumference}`,
    strokeDashoffset: offset,
    transition: 'stroke-dashoffset 0.3s ease'
  }
})
</script>