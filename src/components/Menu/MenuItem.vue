<template>
  <li :class="menuItemClass" @click="handleClick">
    <span v-if="item.icon" class="fl-menu-item__icon">
      <component :is="item.icon" />
    </span>
    <span class="fl-menu-item__title">{{ item.title }}</span>
  </li>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import type { MenuItemProps, MenuItem } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<MenuItemProps>(), {
  item: () => ({ title: '', path: '' }),
  index: '',
  disabled: false,
  showIcon: true
})

const emit = defineEmits<{
  click: [item: MenuItem]
}>()

const menu = inject<{
  mode: string
  collapse: boolean
  activeIndex: { value: string | number }
  theme: string
  select: (index: string | number, item: MenuItem) => void
}>('flMenu')

const menuItemClass = computed(() => {
  return classNames(
    'fl-menu-item',
    `fl-menu-item--${menu?.mode || 'horizontal'}`,
    menu?.activeIndex?.value === props.index && 'fl-menu-item--active',
    props.disabled && 'fl-menu-item--disabled',
    menu?.theme && `fl-menu-item--${menu.theme}`
  )
})

const handleClick = () => {
  if (props.disabled) return
  emit('click', props.item)
  if (menu) {
    menu.select(props.index, props.item)
  }
}
</script>