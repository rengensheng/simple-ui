<template>
  <nav :class="breadcrumbClass">
    <slot />
  </nav>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { BreadcrumbProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<BreadcrumbProps>(), {
  separator: '/'
})

provide('separator', props.separator)

const breadcrumbClass = computed(() => {
  return classNames('fl-breadcrumb')
})
</script>