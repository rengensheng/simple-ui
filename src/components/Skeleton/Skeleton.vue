<template>
  <div v-if="loading" :class="skeletonClass">
    <div v-if="avatar" class="fl-skeleton__avatar" :class="avatarSizeClass" />
    <div class="fl-skeleton__content">
      <div v-for="(row, index) in computedRows" :key="index" class="fl-skeleton__row" :style="getRowStyle(index)" />
    </div>
  </div>
  <div v-else>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SkeletonProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<SkeletonProps>(), {
  loading: true,
  animated: true,
  rows: 3,
  rowsWidth: () => [],
  avatar: false,
  avatarSize: 'md'
})

const skeletonClass = computed(() => {
  return classNames(
    'fl-skeleton',
    props.animated && 'fl-skeleton--animated'
  )
})

const avatarSizeClass = computed(() => {
  return typeof props.avatarSize === 'string' ? `fl-skeleton__avatar--${props.avatarSize}` : ''
})

const computedRows = computed(() => {
  const rows = []
  for (let i = 0; i < props.rows; i++) {
    rows.push(i)
  }
  return rows
})

const getRowStyle = (index: number) => {
  const widths = props.rowsWidth
  if (widths[index]) {
    return { width: addUnit(widths[index]) }
  }
  if (index === 0) {
    return { width: '40%' }
  }
  if (index === props.rows - 1) {
    return { width: '60%' }
  }
  return {}
}
</script>