<template>
  <div :class="rowClass" :style="rowStyle">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { RowProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<RowProps>(), {
  gutter: 0,
  justify: 'start',
  align: 'top',
  wrap: true
})

provide('flRowGutter', props.gutter)

const rowClass = computed(() => {
  return classNames(
    'fl-row',
    `fl-row--justify-${props.justify}`,
    `fl-row--align-${props.align}`,
    props.wrap ? 'fl-row--wrap' : 'fl-row--nowrap'
  )
})

const rowStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.gutter && props.gutter > 0) {
    const margin = -(props.gutter / 2)
    style.marginLeft = `${margin}px`
    style.marginRight = `${margin}px`
  }
  return style
})
</script>