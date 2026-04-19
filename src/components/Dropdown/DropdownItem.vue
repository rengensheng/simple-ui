<template>
  <li :class="dropdownItemClass" @click="handleClick">
    <span v-if="item.icon" class="fl-dropdown-item__icon">
      <component :is="item.icon" />
    </span>
    <span class="fl-dropdown-item__label">{{ item.label }}</span>
  </li>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { DropdownItemProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<DropdownItemProps>(), {
  item: () => ({ label: '', value: '' }),
  disabled: false,
  divided: false
})

const emit = defineEmits<{
  click: [item: DropdownItem]
}>()

const dropdownItemClass = computed(() => {
  return classNames(
    'fl-dropdown-item',
    props.item.disabled && 'fl-dropdown-item--disabled',
    props.divided && 'fl-dropdown-item--divided'
  )
})

const handleClick = () => {
  if (props.item.disabled) return
  emit('click', props.item)
}
</script>