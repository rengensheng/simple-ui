<template>
  <aside :class="asideClass" :style="asideStyle">
    <slot />
  </aside>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { AsideProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<AsideProps>(), {
  width: 200
})

const asideClass = computed(() => {
  return classNames(
    'fl-aside',
    props.collapsed && 'fl-aside--collapsed'
  )
})

const asideStyle = computed(() => {
  return {
    width: props.collapsed ? addUnit(props.collapsedWidth || 64) : addUnit(props.width)
  }
})
</script>