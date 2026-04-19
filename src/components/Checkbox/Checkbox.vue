<template>
  <label :class="checkboxClass" @click="handleClick">
    <span class="fl-checkbox__input">
      <span class="fl-checkbox__inner">
        <svg v-if="isChecked && !indeterminate" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg v-if="indeterminate" viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M4 12h16" stroke-linecap="round"/>
        </svg>
      </span>
    </span>
    <span v-if="label" class="fl-checkbox__label">{{ label }}</span>
    <slot />
  </label>
</template>

<script setup lang="ts">
import { computed, inject, type ComputedRef } from 'vue'
import type { CheckboxProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: false,
  value: '',
  label: '',
  disabled: false,
  indeterminate: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean | (string | number)[]]
  change: [value: boolean | (string | number)[]]
}>()

// 注入 CheckboxGroup 的值
const groupModelValue = inject<ComputedRef<(string | number)[]>|null>('checkboxGroupValue', null)
const groupDisabled = inject<ComputedRef<boolean>|null>('checkboxGroupDisabled', null)
const groupChangeHandler = inject<(value: (string | number)[]) => void|null>('checkboxGroupChange', null)

const isDisabled = computed(() => props.disabled || (groupDisabled?.value ?? false))

const isChecked = computed(() => {
  if (groupModelValue) {
    return groupModelValue.value.includes(props.value as string | number)
  }
  if (Array.isArray(props.modelValue)) {
    return props.modelValue.includes(props.value as string | number)
  }
  return props.modelValue === true
})

const checkboxClass = computed(() => {
  return classNames(
    'fl-checkbox',
    isChecked.value && 'fl-checkbox--checked',
    props.indeterminate && 'fl-checkbox--indeterminate',
    isDisabled.value && 'fl-checkbox--disabled'
  )
})

const handleClick = () => {
  if (isDisabled.value) return

  if (groupModelValue && groupChangeHandler) {
    const newValue = [...groupModelValue.value]
    const val = props.value as string | number
    if (isChecked.value) {
      const index = newValue.indexOf(val)
      newValue.splice(index, 1)
    } else {
      newValue.push(val)
    }
    groupChangeHandler(newValue)
    return
  }

  if (Array.isArray(props.modelValue)) {
    const newValue = [...props.modelValue]
    const val = props.value as string | number
    if (isChecked.value) {
      const index = newValue.indexOf(val)
      newValue.splice(index, 1)
    } else {
      newValue.push(val)
    }
    emit('update:modelValue', newValue)
    emit('change', newValue)
  } else {
    const newValue = !props.modelValue
    emit('update:modelValue', newValue)
    emit('change', newValue)
  }
}
</script>