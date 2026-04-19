<template>
  <div :class="cardClass">
    <div v-if="title || slots.header" class="fl-card__header">
      <div>
        <div class="fl-card__title">{{ title }}</div>
        <div v-if="subtitle" class="fl-card__subtitle">{{ subtitle }}</div>
      </div>
      <div class="fl-card__extra">
        <slot name="extra" />
      </div>
    </div>
    <div class="fl-card__body">
      <slot />
    </div>
    <div v-if="slots.footer" class="fl-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { CardProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<CardProps>(), {
  title: '',
  subtitle: '',
  shadow: 'hover',
  bordered: true,
  hoverable: false
})

const slots = useSlots()

const cardClass = computed(() => {
  return classNames(
    'fl-card',
    `fl-card--shadow-${props.shadow}`,
    props.bordered && 'fl-card--bordered',
    props.hoverable && 'fl-card--hoverable'
  )
})
</script>