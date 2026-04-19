<template>
  <div :class="pickerClass" ref="pickerRef">
    <div class="fl-date-picker__trigger" @click="handleTriggerClick">
      <input
        class="fl-date-picker__input"
        :value="displayValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :size="size"
        readonly
      />
      <span class="fl-date-picker__icon">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <path d="M16 2v4M8 2v4M3 10h18"/>
        </svg>
      </span>
      <span v-if="clearable && modelValue" class="fl-date-picker__clear" @click.stop="handleClear">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
        </svg>
      </span>
    </div>
    <div v-if="isOpen" class="fl-date-picker__dropdown">
      <FlCalendar
        :model-value="currentDate"
        :disabled-date="disabledDate"
        :min-date="minDate"
        :max-date="maxDate"
        @change="handleDateSelect"
      />
      <div v-if="type === 'datetime'" class="fl-date-picker__time">
        <div class="fl-date-picker__time-label">时间</div>
        <div class="fl-date-picker__time-inputs">
          <input v-model="hours" class="fl-date-picker__time-input" placeholder="时" @change="handleTimeChange" />
          <span>:</span>
          <input v-model="minutes" class="fl-date-picker__time-input" placeholder="分" @change="handleTimeChange" />
          <span>:</span>
          <input v-model="seconds" class="fl-date-picker__time-input" placeholder="秒" @change="handleTimeChange" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import type { DatePickerProps } from '../../types'
import { classNames } from '../../utils'
import FlCalendar from '../Calendar/Calendar.vue'

const props = withDefaults(defineProps<DatePickerProps>(), {
  modelValue: undefined,
  type: 'date',
  format: 'YYYY-MM-DD',
  valueFormat: 'YYYY-MM-DD',
  placeholder: '选择日期',
  disabled: false,
  clearable: true,
  size: 'md',
  editable: false,
  minDate: undefined,
  maxDate: undefined,
  disabledDate: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: Date | string | null]
  change: [value: Date | string | null]
}>()

const pickerRef = ref<HTMLElement>()
const isOpen = ref(false)
const currentDate = ref<Date>()
const hours = ref('00')
const minutes = ref('00')
const seconds = ref('00')

watch(() => props.modelValue, (value) => {
  if (value) {
    const date = typeof value === 'string' ? new Date(value) : value
    currentDate.value = date
    hours.value = String(date.getHours()).padStart(2, '0')
    minutes.value = String(date.getMinutes()).padStart(2, '0')
    seconds.value = String(date.getSeconds()).padStart(2, '0')
  } else {
    currentDate.value = undefined
  }
}, { immediate: true })

const pickerClass = computed(() => {
  return classNames(
    'fl-date-picker',
    `fl-date-picker--${props.size}`,
    isOpen.value && 'fl-date-picker--open',
    props.disabled && 'fl-date-picker--disabled'
  )
})

const displayValue = computed(() => {
  if (!currentDate.value) return ''
  const d = currentDate.value
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  
  if (props.type === 'datetime') {
    const h = hours.value
    const min = minutes.value
    const s = seconds.value
    return `${y}-${m}-${day} ${h}:${min}:${s}`
  }
  return `${y}-${m}-${day}`
})

const handleTriggerClick = () => {
  if (!props.disabled) {
    isOpen.value = !isOpen.value
  }
}

const handleDateSelect = (date: Date) => {
  currentDate.value = date
  if (props.type !== 'datetime') {
    isOpen.value = false
    emitValue()
  }
}

const handleTimeChange = () => {
  emitValue()
}

const emitValue = () => {
  if (currentDate.value) {
    const d = new Date(currentDate.value)
    d.setHours(Number(hours.value), Number(minutes.value), Number(seconds.value))
    emit('update:modelValue', props.valueFormat === 'date' ? d : displayValue.value)
    emit('change', props.valueFormat === 'date' ? d : displayValue.value)
  }
}

const handleClear = () => {
  currentDate.value = undefined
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