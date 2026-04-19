<template>
  <footer :class="footerClass" :style="footerStyle">
    <slot />
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FooterProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<FooterProps>(), {
  height: 60
})

const footerClass = computed(() => {
  return classNames('fl-footer')
})

const footerStyle = computed(() => {
  return {
    height: addUnit(props.height)
  }
})
</script>