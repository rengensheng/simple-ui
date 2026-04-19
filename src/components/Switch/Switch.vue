<template>
  <span :class="switchClass" @click="handleClick">
    <span class="fl-switch__track">
      <span v-if="activeText || inactiveText" class="fl-switch__text fl-switch__text--active">{{ activeText }}</span>
      <span v-if="activeText || inactiveText" class="fl-switch__text fl-switch__text--inactive">{{ inactiveText }}</span>
      <span class="fl-switch__thumb">
        <span v-if="loading" class="fl-switch__loading">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
            <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
          </svg>
        </span>
      </span>
    </span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SwitchProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<SwitchProps>(), {
  modelValue: false,
  disabled: false,
  loading: false,
  size: 'md',
  activeText: '',
  inactiveText: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

const switchClass = computed(() => {
  return classNames(
    'fl-switch',
    `fl-switch--${props.size}`,
    props.modelValue && 'fl-switch--on',
    props.disabled && 'fl-switch--disabled',
    props.loading && 'fl-switch--loading'
  )
})

const handleClick = () => {
  if (props.disabled || props.loading) return
  const newValue = !props.modelValue
  emit('update:modelValue', newValue)
  emit('change', newValue)
}
</script>