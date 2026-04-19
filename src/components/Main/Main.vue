<template>
  <main :class="mainClass">
    <slot />
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MainProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<MainProps>(), {})

const mainClass = computed(() => {
  return classNames('fl-main')
})
</script>