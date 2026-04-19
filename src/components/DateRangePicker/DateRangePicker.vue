<template>
  <div :class="pickerClass" ref="pickerRef">
    <div class="fl-date-range-picker__trigger" @click="handleTriggerClick">
      <input
        class="fl-date-range-picker__input"
        :value="displayStartValue"
        :placeholder="startPlaceholder"
        :disabled="disabled"
        readonly
      />
      <span class="fl-date-range-picker__separator">{{ rangeSeparator }}</span>
      <input
        class="fl-date-range-picker__input"
        :value="displayEndValue"
        :placeholder="endPlaceholder"
        :disabled="disabled"
        readonly
      />
      <span class="fl-date-range-picker__icon">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2"/>
          <path d="M16 2v4M8 2v4M3 10h18"/>
        </svg>
      </span>
      <span v-if="clearable && startDate" class="fl-date-range-picker__clear" @click.stop="handleClear">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
        </svg>
      </span>
    </div>
    <div v-if="isOpen" class="fl-date-range-picker__dropdown">
      <div class="fl-date-range-picker__calendars">
        <FlCalendar
          :model-value="startDate"
          :min-date="minDate"
          :max-date="endDate || maxDate"
          @change="handleStartSelect"
        />
        <FlCalendar
          :model-value="endDate"
          :min-date="startDate || minDate"
          :max-date="maxDate"
          @change="handleEndSelect"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import type { DateRangePickerProps } from '../../types'
import { classNames } from '../../utils'
import FlCalendar from '../Calendar/Calendar.vue'

const props = withDefaults(defineProps<DateRangePickerProps>(), {
  modelValue: null,
  type: 'daterange',
  format: 'YYYY-MM-DD',
  valueFormat: 'YYYY-MM-DD',
  startPlaceholder: '开始日期',
  endPlaceholder: '结束日期',
  disabled: false,
  clearable: true,
  size: 'md',
  rangeSeparator: '-',
  minDate: undefined,
  maxDate: undefined,
  disabledDate: undefined
})

const emit = defineEmits<{
  'update:modelValue': [value: [Date | string, Date | string] | null]
  change: [value: [Date | string, Date | string] | null]
}>()

const pickerRef = ref<HTMLElement>()
const isOpen = ref(false)
const startDate = ref<Date>()
const endDate = ref<Date>()

watch(() => props.modelValue, (value) => {
  if (value && value[0] && value[1]) {
    startDate.value = typeof value[0] === 'string' ? new Date(value[0]) : value[0]
    endDate.value = typeof value[1] === 'string' ? new Date(value[1]) : value[1]
  } else {
    startDate.value = undefined
    endDate.value = undefined
  }
}, { immediate: true })

const pickerClass = computed(() => {
  return classNames(
    'fl-date-range-picker',
    `fl-date-range-picker--${props.size}`,
    isOpen.value && 'fl-date-range-picker--open',
    props.disabled && 'fl-date-range-picker--disabled'
  )
})

const formatDate = (date: Date | undefined) => {
  if (!date) return ''
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const displayStartValue = computed(() => formatDate(startDate.value))
const displayEndValue = computed(() => formatDate(endDate.value))

const handleTriggerClick = () => {
  if (!props.disabled) {
    isOpen.value = !isOpen.value
  }
}

const handleStartSelect = (date: Date) => {
  startDate.value = date
  if (endDate.value && startDate.value > endDate.value) {
    endDate.value = undefined
  }
  emitValue()
}

const handleEndSelect = (date: Date) => {
  endDate.value = date
  if (startDate.value && endDate.value < startDate.value) {
    startDate.value = undefined
  }
  if (startDate.value && endDate.value) {
    isOpen.value = false
  }
  emitValue()
}

const emitValue = () => {
  if (startDate.value && endDate.value) {
    const start = props.valueFormat === 'date' ? startDate.value : formatDate(startDate.value)
    const end = props.valueFormat === 'date' ? endDate.value : formatDate(endDate.value)
    emit('update:modelValue', [start, end])
    emit('change', [start, end])
  } else {
    emit('update:modelValue', null)
    emit('change', null)
  }
}

const handleClear = () => {
  startDate.value = undefined
  endDate.value = undefined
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