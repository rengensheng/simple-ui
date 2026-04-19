<template>
  <form :class="formClass" @submit.prevent="handleSubmit" @reset="handleReset">
    <slot />
  </form>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import type { FormProps, FormRule } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<FormProps>(), {
  model: () => ({}),
  rules: () => ({}),
  labelWidth: '80px',
  labelPosition: 'right',
  size: 'md',
  inline: false,
  disabled: false
})

const emit = defineEmits<{
  submit: [model: Record<string, unknown>]
  reset: []
}>()

const formClass = computed(() => {
  return classNames(
    'fl-form',
    `fl-form--${props.size}`,
    `fl-form--label-${props.labelPosition}`,
    props.inline && 'fl-form--inline',
    props.disabled && 'fl-form--disabled'
  )
})

const fields = ref<Set<string>>(new Set())
const errors = ref<Record<string, string>>({})

const registerField = (prop: string) => {
  fields.value.add(prop)
}

const unregisterField = (prop: string) => {
  fields.value.delete(prop)
  delete errors.value[prop]
}

const validateField = async (prop: string): Promise<boolean> => {
  const rules = props.rules[prop] || []
  const value = props.model[prop]
  
  for (const rule of rules) {
    if (rule.required && (value === undefined || value === null || value === '')) {
      errors.value[prop] = rule.message || '此字段为必填项'
      return false
    }
    if (rule.min !== undefined && typeof value === 'string' && value.length < rule.min) {
      errors.value[prop] = rule.message || `最少输入 ${rule.min} 个字符`
      return false
    }
    if (rule.max !== undefined && typeof value === 'string' && value.length > rule.max) {
      errors.value[prop] = rule.message || `最多输入 ${rule.max} 个字符`
      return false
    }
    if (rule.pattern && !rule.pattern.test(String(value))) {
      errors.value[prop] = rule.message || '格式不正确'
      return false
    }
    if (rule.validator) {
      try {
        await new Promise<void>((resolve, reject) => {
          rule.validator(value, rule, (error?: string) => {
            if (error) {
              errors.value[prop] = error
              reject(error)
            } else {
              resolve()
            }
          })
        })
      } catch {
        return false
      }
    }
  }
  
  delete errors.value[prop]
  return true
}

const validate = async (): Promise<boolean> => {
  let valid = true
  for (const prop of fields.value) {
    const fieldValid = await validateField(prop)
    if (!fieldValid) valid = false
  }
  return valid
}

const resetFields = () => {
  errors.value = {}
  emit('reset')
}

provide('flForm', {
  model: props.model,
  rules: props.rules,
  labelWidth: props.labelWidth,
  labelPosition: props.labelPosition,
  size: props.size,
  disabled: props.disabled,
  inline: props.inline,
  registerField,
  unregisterField,
  validateField,
  errors
})

const handleSubmit = async () => {
  const valid = await validate()
  if (valid) {
    emit('submit', props.model)
  }
}

const handleReset = () => {
  resetFields()
}

defineExpose({
  validate,
  resetFields,
  validateField
})
</script>