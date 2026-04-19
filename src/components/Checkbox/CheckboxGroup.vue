<template>
  <div :class="groupClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, type ComputedRef } from 'vue'
import type { CheckboxProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<{
  modelValue?: (string | number)[]
  disabled?: boolean
  direction?: 'horizontal' | 'vertical'
}>(), {
  modelValue: () => [],
  disabled: false,
  direction: 'horizontal'
})

const emit = defineEmits<{
  'update:modelValue': [value: (string | number)[]]
  change: [value: (string | number)[]]
}>()

const groupClass = computed(() => {
  return classNames(
    'fl-checkbox-group',
    `fl-checkbox-group--${props.direction}`
  )
})

const groupModelValue = computed(() => props.modelValue)
const groupDisabled = computed(() => props.disabled)

provide<ComputedRef<(string | number)[]>>('checkboxGroupValue', groupModelValue)
provide<ComputedRef<boolean>>('checkboxGroupDisabled', groupDisabled)
provide<(value: (string | number)[]) => void>('checkboxGroupChange', (value) => {
  emit('update:modelValue', value)
  emit('change', value)
})
</script>