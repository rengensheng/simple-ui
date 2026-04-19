<template>
  <span :class="spinnerClass" :style="spinnerStyle">
    <span class="fl-spinner__circle" />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SpinnerProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<SpinnerProps>(), {
  size: 'md',
  color: '',
  thickness: 2,
  speed: 'normal'
})

const spinnerClass = computed(() => {
  return classNames(
    'fl-spinner',
    typeof props.size === 'string' && `fl-spinner--${props.size}`,
    props.thickness === 1 && 'fl-spinner--thin',
    props.thickness >= 3 && 'fl-spinner--thick',
    `fl-spinner--${props.speed}`
  )
})

const spinnerStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.color) {
    style.color = props.color
  }
  if (typeof props.size === 'number') {
    style.width = addUnit(props.size) || ''
    style.height = addUnit(props.size) || ''
  }
  return style
})
</script>