<template>
  <div :class="dividerClass">
    <span v-if="slots.default && direction === 'horizontal'" class="fl-divider__text">
      <slot />
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { DividerProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<DividerProps>(), {
  direction: 'horizontal',
  contentPosition: 'center',
  dashed: false
})

const slots = useSlots()

const dividerClass = computed(() => {
  return classNames(
    'fl-divider',
    `fl-divider--${props.direction}`,
    `fl-divider--${props.contentPosition}`,
    props.dashed && 'fl-divider--dashed',
    !slots.default && 'fl-divider--no-text'
  )
})
</script>