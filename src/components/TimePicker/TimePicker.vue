<template>
  <div :class="pickerClass" ref="pickerRef">
    <div class="fl-time-picker__trigger" @click="handleTriggerClick">
      <input
        class="fl-time-picker__input"
        :value="displayValue"
        :placeholder="placeholder"
        :disabled="disabled"
        readonly
      />
      <span class="fl-time-picker__icon">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      </span>
      <span v-if="clearable && modelValue" class="fl-time-picker__clear" @click.stop="handleClear">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
        </svg>
      </span>
    </div>
    <div v-if="isOpen" class="fl-time-picker__dropdown">
      <div class="fl-time-picker__columns">
        <div class="fl-time-picker__column">
          <ul class="fl-time-picker__list" ref="hoursList">
            <li
              v-for="h in 24"
              :key="h - 1"
              :class="['fl-time-picker__item', { 'fl-time-picker__item--active': hours === h - 1 }]"
              @click="selectHour(h - 1)"
            >
              {{ String(h - 1).padStart(2, '0') }}
            </li>
          </ul>
        </div>
        <div class="fl-time-picker__column">
          <ul class="fl-time-picker__list" ref="minutesList">
            <li
              v-for="m in 60"
              :key="m - 1"
              :class="['fl-time-picker__item', { 'fl-time-picker__item--active': minutes === m - 1 }]"
              @click="selectMinute(m - 1)"
            >
              {{ String(m - 1).padStart(2, '0') }}
            </li>
          </ul>
        </div>
        <div class="fl-time-picker__column">
          <ul class="fl-time-picker__list" ref="secondsList">
            <li
              v-for="s in 60"
              :key="s - 1"
              :class="['fl-time-picker__item', { 'fl-time-picker__item--active': seconds === s - 1 }]"
              @click="selectSecond(s - 1)"
            >
              {{ String(s - 1).padStart(2, '0') }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import type { TimePickerProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<TimePickerProps>(), {
  modelValue: undefined,
  type: 'time',
  format: 'HH:mm:ss',
  valueFormat: 'HH:mm:ss',
  placeholder: '选择时间',
  disabled: false,
  clearable: true,
  size: 'md',
  step: 1,
  minTime: undefined,
  maxTime: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: Date | string | null]
  change: [value: Date | string | null]
}>()

const pickerRef = ref<HTMLElement>()
const isOpen = ref(false)
const hours = ref(0)
const minutes = ref(0)
const seconds = ref(0)

watch(() => props.modelValue, (value) => {
  if (value) {
    if (typeof value === 'string') {
      const parts = value.split(':')
      hours.value = Number(parts[0]) || 0
      minutes.value = Number(parts[1]) || 0
      seconds.value = Number(parts[2]) || 0
    } else {
      hours.value = value.getHours()
      minutes.value = value.getMinutes()
      seconds.value = value.getSeconds()
    }
  }
}, { immediate: true })

const pickerClass = computed(() => {
  return classNames(
    'fl-time-picker',
    `fl-time-picker--${props.size}`,
    isOpen.value && 'fl-time-picker--open',
    props.disabled && 'fl-time-picker--disabled'
  )
})

const displayValue = computed(() => {
  const h = String(hours.value).padStart(2, '0')
  const m = String(minutes.value).padStart(2, '0')
  const s = String(seconds.value).padStart(2, '0')
  return `${h}:${m}:${s}`
})

const handleTriggerClick = () => {
  if (!props.disabled) {
    isOpen.value = !isOpen.value
  }
}

const selectHour = (h: number) => {
  hours.value = h
  emitValue()
}

const selectMinute = (m: number) => {
  minutes.value = m
  emitValue()
}

const selectSecond = (s: number) => {
  seconds.value = s
  emitValue()
}

const emitValue = () => {
  const date = new Date()
  date.setHours(hours.value, minutes.value, seconds.value)
  emit('update:modelValue', props.valueFormat === 'date' ? date : displayValue.value)
  emit('change', props.valueFormat === 'date' ? date : displayValue.value)
}

const handleClear = () => {
  hours.value = 0
  minutes.value = 0
  seconds.value = 0
  emit('update:modelValue', null)
  emit('change', null)
}

const handleOutsideClick = (event: MouseEvent) => {
  if (pickerRef.value && !pickerRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
})
</script>