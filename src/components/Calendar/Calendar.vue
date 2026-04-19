<template>
  <div :class="calendarClass">
    <div v-if="showHeader" class="fl-calendar__header">
      <button class="fl-calendar__btn" @click="prevYear">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11 17l-5-5 5-5M18 17l-5-5 5-5" stroke-linecap="round"/>
        </svg>
      </button>
      <button class="fl-calendar__btn" @click="prevMonth">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6" stroke-linecap="round"/>
        </svg>
      </button>
      <span class="fl-calendar__title">
        {{ currentYear }}年 {{ currentMonth + 1 }}月
      </span>
      <button class="fl-calendar__btn" @click="nextMonth">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 18l6-6-6-6" stroke-linecap="round"/>
        </svg>
      </button>
      <button class="fl-calendar__btn" @click="nextYear">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M13 17l5-5-5-5M6 17l5-5-5-5" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
    <div class="fl-calendar__body">
      <table class="fl-calendar__table">
        <thead>
          <tr>
            <th v-if="showWeekNumbers" class="fl-calendar__week-header">周</th>
            <th v-for="day in weekDays" :key="day" class="fl-calendar__weekday">
              {{ day }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in calendarDays" :key="row[0]?.date?.getTime()">
            <td v-if="showWeekNumbers" class="fl-calendar__week-number">
              {{ row[0]?.weekNumber }}
            </td>
            <td
              v-for="day in row"
              :key="day?.date?.getTime()"
              :class="getDayClass(day)"
              @click="handleDayClick(day)"
            >
              <span v-if="day" class="fl-calendar__day">
                {{ day.day }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { CalendarProps, CalendarDay } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<CalendarProps>(), {
  modelValue: undefined,
  firstDayOfWeek: 0,
  showHeader: true,
  showWeekNumbers: false
})

const emit = defineEmits<{
  'update:modelValue': [date: Date]
  change: [date: Date]
}>()

const currentYear = ref(props.modelValue?.getFullYear() ?? new Date().getFullYear())
const currentMonth = ref(props.modelValue?.getMonth() ?? new Date().getMonth())
const selectedDate = ref(props.modelValue ?? null)

watch(() => props.modelValue, (date) => {
  if (date) {
    currentYear.value = date.getFullYear()
    currentMonth.value = date.getMonth()
    selectedDate.value = date
  }
})

const weekDays = computed(() => {
  const days = ['日', '一', '二', '三', '四', '五', '六']
  const result = []
  for (let i = props.firstDayOfWeek; i < 7; i++) {
    result.push(days[i])
  }
  for (let i = 0; i < props.firstDayOfWeek; i++) {
    result.push(days[i])
  }
  return result
})

const calendarDays = computed(() => {
  const year = currentYear.value
  const month = currentMonth.value
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const days: CalendarDay[][] = []
  
  // 获取本月第一天是星期几
  let startDay = firstDay.getDay() - props.firstDayOfWeek
  if (startDay < 0) startDay += 7
  
  // 上个月的日期填充
  const prevMonthDays = new Date(year, month, 0).getDate()
  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear = month === 0 ? year - 1 : year
  
  // 当前行
  let row: CalendarDay[] = []
  
  // 填充上个月日期
  for (let i = startDay - 1; i >= 0; i--) {
    const date = new Date(prevYear, prevMonth, prevMonthDays - i)
    row.push(createDay(date, false))
  }
  
  // 填充本月日期
  for (let i = 1; i <= lastDay.getDate(); i++) {
    const date = new Date(year, month, i)
    row.push(createDay(date, true))
    if (row.length === 7) {
      days.push(row)
      row = []
    }
  }
  
  // 填充下个月日期
  const nextMonth = month === 11 ? 0 : month + 1
  const nextYear = month === 11 ? year + 1 : year
  let nextDay = 1
  while (row.length < 7) {
    const date = new Date(nextYear, nextMonth, nextDay++)
    row.push(createDay(date, false))
    nextDay++
  }
  days.push(row)
  
  return days
})

const createDay = (date: Date, isCurrentMonth: boolean): CalendarDay => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)
  
  const isToday = date.getTime() === today.getTime()
  const isSelected = selectedDate.value && date.getTime() === selectedDate.value.getTime()
  const isDisabled = props.disabledDate ? props.disabledDate(date) : false
  
  return {
    date,
    day: date.getDate(),
    month: date.getMonth(),
    year: date.getFullYear(),
    isToday,
    isSelected: isSelected || false,
    isDisabled,
    isCurrentMonth,
    weekNumber: getWeekNumber(date)
  }
}

const getWeekNumber = (date: Date): number => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
}

const calendarClass = computed(() => {
  return classNames('fl-calendar')
})

const getDayClass = (day: CalendarDay) => {
  return classNames(
    'fl-calendar__cell',
    day?.isCurrentMonth && 'fl-calendar__cell--current-month',
    !day?.isCurrentMonth && 'fl-calendar__cell--other-month',
    day?.isToday && 'fl-calendar__cell--today',
    day?.isSelected && 'fl-calendar__cell--selected',
    day?.isDisabled && 'fl-calendar__cell--disabled'
  )
}

const handleDayClick = (day: CalendarDay) => {
  if (day?.isDisabled) return
  selectedDate.value = day.date
  emit('update:modelValue', day.date)
  emit('change', day.date)
}

const prevYear = () => {
  currentYear.value--
}

const nextYear = () => {
  currentYear.value++
}

const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}
</script>