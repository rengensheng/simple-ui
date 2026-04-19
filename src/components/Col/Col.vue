<template>
  <div :class="colClass" :style="colStyle">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { ColProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<ColProps>(), {
  span: 24,
  offset: 0,
  push: 0,
  pull: 0
})

const gutter = inject<number>('flRowGutter', 0)

const colClass = computed(() => {
  const classes = ['fl-col']
  
  if (props.span) {
    classes.push(`fl-col--${props.span}`)
  }
  if (props.offset) {
    classes.push(`fl-col--offset-${props.offset}`)
  }
  if (props.push) {
    classes.push(`fl-col--push-${props.push}`)
  }
  if (props.pull) {
    classes.push(`fl-col--pull-${props.pull}`)
  }
  
  // 响应式
  if (props.xs) {
    classes.push(`fl-col--xs-${props.xs}`)
  }
  if (props.sm) {
    classes.push(`fl-col--sm-${props.sm}`)
  }
  if (props.md) {
    classes.push(`fl-col--md-${props.md}`)
  }
  if (props.lg) {
    classes.push(`fl-col--lg-${props.lg}`)
  }
  if (props.xl) {
    classes.push(`fl-col--xl-${props.xl}`)
  }
  
  return classNames(...classes)
})

const colStyle = computed(() => {
  const style: Record<string, string> = {}
  if (gutter && gutter > 0) {
    const padding = gutter / 2
    style.paddingLeft = `${padding}px`
    style.paddingRight = `${padding}px`
  }
  return style
})
</script>