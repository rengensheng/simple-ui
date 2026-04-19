<template>
  <ul :class="menuClass">
    <slot>
      <template v-for="item in items" :key="item.id || item.path">
        <FlSubMenu v-if="item.children && item.children.length > 0" :item="item" :index="item.id || item.path" />
        <FlMenuItem v-else :item="item" :index="item.id || item.path" />
      </template>
    </slot>
  </ul>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import type { MenuProps, MenuItem } from '../../types'
import { classNames } from '../../utils'
import FlMenuItem from './MenuItem.vue'
import FlSubMenu from './SubMenu.vue'

const props = withDefaults(defineProps<MenuProps>(), {
  items: () => [],
  mode: 'horizontal',
  collapse: false,
  defaultActive: '',
  active: '',
  size: 'md',
  theme: 'light',
  accordion: false,
  router: false
})

const emit = defineEmits<{
  'update:active': [value: string | number]
  select: [index: string | number, item: MenuItem]
}>()

const activeIndex = ref(props.active || props.defaultActive)
const openedMenus = ref<Set<string | number>>(new Set())

provide('flMenu', {
  mode: props.mode,
  collapse: props.collapse,
  activeIndex,
  openedMenus,
  theme: props.theme,
  accordion: props.accordion,
  router: props.router,
  select: (index: string | number, item: MenuItem) => {
    activeIndex.value = index
    emit('update:active', index)
    emit('select', index, item)
  },
  openMenu: (index: string | number) => {
    if (props.accordion) {
      openedMenus.value.clear()
    }
    openedMenus.value.add(index)
  },
  closeMenu: (index: string | number) => {
    openedMenus.value.delete(index)
  }
})

const menuClass = computed(() => {
  return classNames(
    'fl-menu',
    `fl-menu--${props.mode}`,
    `fl-menu--${props.size}`,
    `fl-menu--${props.theme}`,
    props.collapse && 'fl-menu--collapse'
  )
})
</script>