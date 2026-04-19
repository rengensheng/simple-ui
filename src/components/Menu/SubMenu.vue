<template>
  <li :class="subMenuClass" @click.stop="handleClick" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
    <div class="fl-sub-menu__title">
      <span v-if="item.icon" class="fl-sub-menu__icon">
        <component :is="item.icon" />
      </span>
      <span class="fl-sub-menu__title-text">{{ item.title }}</span>
      <span class="fl-sub-menu__arrow">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 18l6-6-6-6" stroke-linecap="round"/>
        </svg>
      </span>
    </div>
    <ul v-if="isOpen" class="fl-sub-menu__list">
      <FlMenuItem
        v-for="child in item.children"
        :key="child.id || child.path"
        :item="child"
        :index="child.id || child.path"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import type { SubMenuProps } from '../../types'
import { classNames } from '../../utils'
import FlMenuItem from './MenuItem.vue'

const props = withDefaults(defineProps<SubMenuProps>(), {
  item: () => ({ title: '', children: [] }),
  index: '',
  disabled: false,
  showIcon: true
})

const menu = inject<{
  mode: string
  collapse: boolean
  activeIndex: { value: string | number }
  openedMenus: { value: Set<string | number> }
  theme: string
  accordion: boolean
  openMenu: (index: string | number) => void
  closeMenu: (index: string | number) => void
}>('flMenu')

const isOpen = ref(false)

// 监听openedMenus变化
watch(
  () => menu?.openedMenus?.value,
  (menus) => {
    if (menus && menus.has(props.index)) {
      isOpen.value = true
    } else {
      isOpen.value = false
    }
  },
  { deep: true, immediate: true }
)

const subMenuClass = computed(() => {
  return classNames(
    'fl-sub-menu',
    `fl-sub-menu--${menu?.mode || 'horizontal'}`,
    isOpen.value && 'fl-sub-menu--open',
    props.disabled && 'fl-sub-menu--disabled',
    menu?.theme && `fl-sub-menu--${menu.theme}`
  )
})

const handleClick = () => {
  if (props.disabled) return
  // 水平菜单使用hover，垂直菜单使用click
  if (menu?.mode === 'vertical' && !menu?.collapse) {
    isOpen.value = !isOpen.value
    if (isOpen.value) {
      menu?.openMenu(props.index)
    } else {
      menu?.closeMenu(props.index)
    }
  }
}

const handleMouseEnter = () => {
  if (props.disabled) return
  // 水平菜单或折叠状态下使用hover展开
  if (menu?.mode === 'horizontal' || menu?.collapse) {
    isOpen.value = true
    menu?.openMenu(props.index)
  }
}

const handleMouseLeave = () => {
  if (props.disabled) return
  // 水平菜单或折叠状态下使用hover关闭
  if (menu?.mode === 'horizontal' || menu?.collapse) {
    isOpen.value = false
    menu?.closeMenu(props.index)
  }
}
</script>