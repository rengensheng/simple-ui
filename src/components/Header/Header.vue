<template>
  <header :class="headerClass" :style="headerStyle">
    <slot />
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { HeaderProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<HeaderProps>(), {
  height: 60
})

const headerClass = computed(() => {
  return classNames('fl-header')
})

const headerStyle = computed(() => {
  return {
    height: addUnit(props.height)
  }
})
</script>