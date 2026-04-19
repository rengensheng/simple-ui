<template>
  <div :class="groupClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, type ComputedRef } from 'vue'
import type { RadioGroupProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<RadioGroupProps>(), {
  modelValue: '',
  disabled: false,
  direction: 'horizontal'
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | boolean]
  change: [value: string | number | boolean]
}>()

const groupClass = computed(() => {
  return classNames(
    'fl-radio-group',
    `fl-radio-group--${props.direction}`
  )
})

const groupModelValue = computed(() => props.modelValue)
const groupDisabled = computed(() => props.disabled)

provide<ComputedRef<string | number | boolean>>('radioGroupValue', groupModelValue)
provide<ComputedRef<boolean>>('radioGroupDisabled', groupDisabled)
provide<(value: string | number | boolean) => void>('radioGroupChange', (value) => {
  emit('update:modelValue', value)
  emit('change', value)
})
</script>