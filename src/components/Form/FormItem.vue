<template>
  <div :class="itemClass">
    <label
      v-if="label && labelPosition !== 'top'"
      :class="labelClass"
      :style="labelStyle"
    >
      <span v-if="required" class="fl-form-item__required">*</span>
      {{ label }}
    </label>
    <div class="fl-form-item__content">
      <slot />
      <div v-if="showError && errorMessage" class="fl-form-item__error">
        {{ errorMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch } from 'vue'
import type { FormItemProps, FormRule } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<FormItemProps>(), {
  label: '',
  labelWidth: undefined,
  labelPosition: undefined,
  required: false,
  rules: () => [],
  prop: '',
  size: undefined,
  showMessage: true,
  inline: false
})

const form = inject<{
  model: Record<string, unknown>
  rules: Record<string, FormRule[]>
  labelWidth: string | number
  labelPosition: string
  size: string
  disabled: boolean
  inline: boolean
  registerField: (prop: string) => void
  unregisterField: (prop: string) => void
  validateField: (prop: string) => Promise<boolean>
  errors: Record<string, string>
}>('flForm')

const errorMessage = ref('')

const computedLabelWidth = computed(() => {
  return props.labelWidth ?? form?.labelWidth ?? '80px'
})

const computedLabelPosition = computed(() => {
  return props.labelPosition ?? form?.labelPosition ?? 'right'
})

const computedSize = computed(() => {
  return props.size ?? form?.size ?? 'md'
})

const computedInline = computed(() => {
  return props.inline ?? form?.inline ?? false
})

const itemClass = computed(() => {
  return classNames(
    'fl-form-item',
    `fl-form-item--${computedSize.value}`,
    `fl-form-item--label-${computedLabelPosition.value}`,
    computedInline.value && 'fl-form-item--inline',
    errorMessage.value && 'fl-form-item--error'
  )
})

const labelClass = computed(() => {
  return classNames('fl-form-item__label')
})

const labelStyle = computed(() => {
  return { width: addUnit(computedLabelWidth.value) }
})

const showError = computed(() => {
  return props.showMessage && errorMessage.value
})

// 从 form 中获取错误信息
watch(
  () => form?.errors[props.prop],
  (error) => {
    errorMessage.value = error || ''
  }
)

onMounted(() => {
  if (props.prop && form) {
    form.registerField(props.prop)
  }
})

onUnmounted(() => {
  if (props.prop && form) {
    form.unregisterField(props.prop)
  }
})
</script>