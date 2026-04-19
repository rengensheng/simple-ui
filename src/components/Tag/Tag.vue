<template>
  <span :class="tagClass">
    <slot />
    <span v-if="closable" class="fl-tag__close" @click.stop="handleClose">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
      </svg>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TagProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<TagProps>(), {
  type: 'default',
  size: 'md',
  closable: false,
  hit: false,
  effect: 'light',
  round: false
})

const emit = defineEmits<{
  close: [event: MouseEvent]
}>()

const tagClass = computed(() => {
  return classNames(
    'fl-tag',
    `fl-tag--${props.size}`,
    `fl-tag--${props.type}-${props.effect}`,
    props.hit && 'fl-tag--hit',
    props.round && 'fl-tag--round'
  )
})

const handleClose = (event: MouseEvent) => {
  emit('close', event)
}
</script>