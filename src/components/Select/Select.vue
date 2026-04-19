<template>
  <div :class="selectClass" ref="selectRef">
    <div class="fl-select__trigger" @click="handleTriggerClick">
      <div v-if="multiple && selectedValues.length > 0" class="fl-select__tags">
        <span v-for="item in selectedLabels" :key="item.value" class="fl-select__tag">
          {{ item.label }}
          <span class="fl-select__tag-close" @click.stop="removeTag(item.value)">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
            </svg>
          </span>
        </span>
      </div>
      <span v-else :class="['fl-select__value', { 'fl-select__placeholder': !selectedLabel }]">
        {{ selectedLabel || placeholder }}
      </span>
      <span v-if="clearable && selectedValues.length > 0" class="fl-select__clear" @click.stop="handleClear">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M15 9l-6 6M9 9l6 6" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="fl-select__arrow">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
    <div v-if="isOpen" class="fl-select__dropdown">
      <div v-if="searchable" class="fl-select__search">
        <input
          v-model="searchQuery"
          placeholder="搜索..."
          @keydown.down.prevent="navigateOption(1)"
          @keydown.up.prevent="navigateOption(-1)"
          @keydown.enter.prevent="selectHighlightedOption"
        />
      </div>
      <div v-if="filteredOptions.length === 0" class="fl-select__empty">
        无数据
      </div>
      <div
        v-for="(option, index) in filteredOptions"
        :key="option.value"
        :class="['fl-select__option', {
          'fl-select__option--selected': isSelected(option.value),
          'fl-select__option--disabled': option.disabled,
          'fl-select__option--highlighted': highlightedIndex === index
        }]"
        @click.stop="handleOptionClick(option)"
      >
        <slot name="option" :option="option">
          {{ option.label }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import type { SelectProps, SelectOption } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: '',
  options: () => [],
  placeholder: '请选择',
  disabled: false,
  clearable: false,
  multiple: false,
  searchable: false,
  size: 'md',
  status: 'default'
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | object | (string | number | object)[]]
  change: [value: string | number | object | (string | number | object)[]]
  clear: []
}>()

const selectRef = ref<HTMLElement>()
const isOpen = ref(false)
const searchQuery = ref('')
const highlightedIndex = ref(0)

const selectClass = computed(() => {
  return classNames(
    'fl-select',
    `fl-select--${props.size}`,
    isOpen.value && 'fl-select--open',
    props.disabled && 'fl-select--disabled',
    props.multiple && 'fl-select--multiple',
    props.searchable && 'fl-select--searchable',
    props.status !== 'default' && `fl-select--${props.status}`
  )
})

const selectedValues = computed(() => {
  if (props.multiple) {
    return Array.isArray(props.modelValue) ? props.modelValue : []
  }
  return props.modelValue ? [props.modelValue] : []
})

const selectedLabel = computed(() => {
  if (props.multiple) return ''
  const selected = props.options.find(opt => opt.value === props.modelValue)
  return selected?.label || ''
})

const selectedLabels = computed(() => {
  if (!props.multiple) return []
  return selectedValues.value.map(val => {
    const opt = props.options.find(o => o.value === val)
    return { value: val, label: opt?.label || String(val) }
  })
})

const filteredOptions = computed(() => {
  if (!props.searchable || !searchQuery.value) return props.options
  return props.options.filter(opt =>
    opt.label.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const isSelected = (value: string | number) => {
  return selectedValues.value.includes(value)
}

const handleTriggerClick = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

const handleOptionClick = (option: SelectOption) => {
  if (option.disabled) return

  if (props.multiple) {
    const currentValues = [...selectedValues.value] as (string | number)[]
    const index = currentValues.indexOf(option.value)
    if (index > -1) {
      currentValues.splice(index, 1)
    } else {
      currentValues.push(option.value)
    }
    emit('update:modelValue', currentValues)
    emit('change', currentValues)
  } else {
    emit('update:modelValue', option.value)
    emit('change', option.value)
    isOpen.value = false
  }
}

const removeTag = (value: string | number) => {
  const currentValues = selectedValues.value.filter(v => v !== value) as (string | number)[]
  emit('update:modelValue', currentValues)
  emit('change', currentValues)
}

const handleClear = () => {
  emit('update:modelValue', props.multiple ? [] : '')
  emit('change', props.multiple ? [] : '')
  emit('clear')
}

const navigateOption = (direction: number) => {
  const newIndex = highlightedIndex.value + direction
  if (newIndex >= 0 && newIndex < filteredOptions.value.length) {
    highlightedIndex.value = newIndex
  }
}

const selectHighlightedOption = () => {
  const option = filteredOptions.value[highlightedIndex.value]
  if (option && !option.disabled) {
    handleOptionClick(option)
  }
}

// 处理外部点击关闭
const handleOutsideClick = (event: MouseEvent) => {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
})

// 重置高亮索引
watch(filteredOptions, () => {
  highlightedIndex.value = 0
})
</script>