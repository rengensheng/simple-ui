<template>
  <section :class="containerClass">
    <slot />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ContainerProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<ContainerProps>(), {
  direction: 'horizontal',
  fluid: false
})

const containerClass = computed(() => {
  return classNames(
    'fl-container',
    `fl-container--${props.direction}`,
    props.fluid && 'fl-container--fluid'
  )
})
</script>