<template>
  <div :class="tooltipClass" @mouseenter="show" @mouseleave="hide" @focus="show" @blur="hide">
    <div class="fl-tooltip__trigger">
      <slot />
    </div>
    <div :class="contentClass">
      <slot name="content">{{ content }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { TooltipProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<TooltipProps>(), {
  content: '',
  placement: 'top',
  trigger: 'hover',
  disabled: false,
  visibleArrow: true
})

const visible = ref(false)

const tooltipClass = computed(() => {
  return classNames('fl-tooltip')
})

const contentClass = computed(() => {
  return classNames(
    'fl-tooltip__content',
    `fl-tooltip--${props.placement}`,
    visible.value && 'fl-tooltip--visible'
  )
})

const show = () => {
  if (props.disabled) return
  visible.value = true
}

const hide = () => {
  visible.value = false
}
</script>