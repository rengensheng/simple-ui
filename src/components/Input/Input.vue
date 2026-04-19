<template>
  <div :class="inputWrapperClass">
    <div class="fl-input__wrapper" @click="handleFocus">
      <span v-if="prefixIcon" class="fl-input__prefix">
        <component :is="prefixIcon" />
      </span>
      <input
        ref="inputRef"
        :class="inputClass"
        :type="computedType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :minlength="minlength"
        :autocomplete="autocomplete"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
        @change="handleChange"
      />
      <span v-if="suffixIcon || showClear || showPasswordToggle" class="fl-input__suffix">
        <component :is="suffixIcon" v-if="suffixIcon && !showClear && !showPasswordToggle" />
        <span v-if="showClear" class="fl-input__clear" @click.stop="handleClear">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
          </svg>
        </span>
        <span v-if="showPasswordToggle" class="fl-input__password" @click.stop="togglePassword">
          <svg v-if="!isPasswordVisible" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          </svg>
        </span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, type VNode } from 'vue'
import type { InputProps } from '../../types'
import { classNames, isEmpty } from '../../utils'

const props = withDefaults(defineProps<InputProps>(), {
  modelValue: '',
  type: 'text',
  size: 'md',
  disabled: false,
  readonly: false,
  clearable: false,
  showPassword: false,
  status: 'default'
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  input: [value: string | number]
  change: [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  clear: []
}>()

const inputRef = ref<HTMLInputElement>()
const isFocused = ref(false)
const isPasswordVisible = ref(false)

const computedType = computed(() => {
  if (props.type === 'password') {
    return isPasswordVisible.value ? 'text' : 'password'
  }
  return props.type
})

const showClear = computed(() => {
  return props.clearable && !isEmpty(props.modelValue) && !props.disabled && !props.readonly
})

const showPasswordToggle = computed(() => {
  return props.showPassword && props.type === 'password' && !props.disabled
})

const inputWrapperClass = computed(() => {
  return classNames(
    'fl-input',
    `fl-input--${props.size}`,
    props.disabled && 'fl-input--disabled',
    props.readonly && 'fl-input--readonly',
    isFocused.value && 'fl-input--focused',
    props.status !== 'default' && `fl-input--${props.status}`
  )
})

const inputClass = computed(() => {
  return classNames('fl-input__inner')
})

const handleInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  emit('update:modelValue', value)
  emit('input', value)
}

const handleChange = (event: Event) => {
  const value = (event.target as HTMLInputElement).value
  emit('change', value)
}

const handleFocus = (event: FocusEvent) => {
  if (!props.disabled) {
    isFocused.value = true
    emit('focus', event)
  }
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}

const handleClear = () => {
  emit('update:modelValue', '')
  emit('input', '')
  emit('clear')
  inputRef.value?.focus()
}

const togglePassword = () => {
  isPasswordVisible.value = !isPasswordVisible.value
}

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  input: inputRef
})
</script>