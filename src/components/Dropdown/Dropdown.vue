<template>
  <div :class="dropdownClass" ref="dropdownRef">
    <div class="fl-dropdown__trigger" @click="handleTriggerClick" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
      <slot />
    </div>
    <div v-if="isOpen" class="fl-dropdown__menu">
      <slot name="dropdown">
        <FlDropdownItem
          v-for="item in items"
          :key="item.value"
          :item="item"
          @click="handleItemClick(item)"
        />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import type { DropdownProps, DropdownItem } from '../../types'
import { classNames } from '../../utils'
import FlDropdownItem from './DropdownItem.vue'

const props = withDefaults(defineProps<DropdownProps>(), {
  items: () => [],
  trigger: 'hover',
  placement: 'bottom-start',
  disabled: false,
  visibleArrow: false,
  hideOnClick: true
})

const emit = defineEmits<{
  click: [item: DropdownItem]
  command: [command: string | number]
}>()

const dropdownRef = ref<HTMLElement>()
const isOpen = ref(false)

const dropdownClass = computed(() => {
  return classNames(
    'fl-dropdown',
    `fl-dropdown--${props.placement}`,
    isOpen.value && 'fl-dropdown--open',
    props.disabled && 'fl-dropdown--disabled'
  )
})

const handleTriggerClick = () => {
  if (props.disabled) return
  if (props.trigger === 'click') {
    isOpen.value = !isOpen.value
  }
}

const handleMouseEnter = () => {
  if (props.disabled) return
  if (props.trigger === 'hover') {
    isOpen.value = true
  }
}

const handleMouseLeave = () => {
  if (props.trigger === 'hover') {
    isOpen.value = false
  }
}

const handleItemClick = (item: DropdownItem) => {
  if (item.disabled) return
  emit('click', item)
  emit('command', item.value!)
  if (props.hideOnClick) {
    isOpen.value = false
  }
}

const handleOutsideClick = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

const handleContextMenu = (event: MouseEvent) => {
  if (props.trigger === 'contextmenu') {
    event.preventDefault()
    isOpen.value = true
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  if (dropdownRef.value) {
    dropdownRef.value.addEventListener('contextmenu', handleContextMenu)
  }
})

onUnmounted(() => {
  document.removeEventListener('click', handleOutsideClick)
})
</script>