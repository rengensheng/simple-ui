<template>
  <div :class="spacerClass" :style="spacerStyle" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SpacerProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<SpacerProps>(), {
  size: 'lg',
  direction: 'vertical'
})

const spacerClass = computed(() => {
  if (typeof props.size === 'string') {
    return classNames(
      'fl-spacer',
      `fl-spacer--${props.direction}`,
      `fl-spacer--${props.size}`
    )
  }
  return classNames('fl-spacer', `fl-spacer--${props.direction}`)
})

const spacerStyle = computed(() => {
  if (typeof props.size === 'number') {
    if (props.direction === 'horizontal') {
      return { width: addUnit(props.size) }
    }
    return { height: addUnit(props.size) }
  }
  return {}
})
</script>