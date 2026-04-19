<template>
  <label :class="radioClass" @click="handleClick">
    <span class="fl-radio__input">
      <span class="fl-radio__inner" />
    </span>
    <span v-if="label" class="fl-radio__label">{{ label }}</span>
    <slot />
  </label>
</template>

<script setup lang="ts">
import { computed, inject, type ComputedRef } from 'vue'
import type { RadioProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<RadioProps>(), {
  modelValue: '',
  value: '',
  label: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | boolean]
  change: [value: string | number | boolean]
}>()

// 注入 RadioGroup 的值
const groupModelValue = inject<ComputedRef<string | number | boolean>|null>('radioGroupValue', null)
const groupDisabled = inject<ComputedRef<boolean>|null>('radioGroupDisabled', null)
const groupChangeHandler = inject<(value: string | number | boolean) => void|null>('radioGroupChange', null)

const isDisabled = computed(() => props.disabled || (groupDisabled?.value ?? false))

const isChecked = computed(() => {
  if (groupModelValue) {
    return groupModelValue.value === props.value
  }
  return props.modelValue === props.value
})

const radioClass = computed(() => {
  return classNames(
    'fl-radio',
    isChecked.value && 'fl-radio--checked',
    isDisabled.value && 'fl-radio--disabled'
  )
})

const handleClick = () => {
  if (isDisabled.value) return

  if (groupModelValue && groupChangeHandler) {
    groupChangeHandler(props.value as string | number | boolean)
    return
  }

  emit('update:modelValue', props.value)
  emit('change', props.value)
}
</script>