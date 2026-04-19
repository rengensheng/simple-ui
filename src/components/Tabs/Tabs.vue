<template>
  <div :class="tabsClass">
    <div :class="navClass">
      <div
        v-for="tab in tabs"
        :key="tab.name"
        :class="['fl-tabs__tab', {
          'fl-tabs__tab--active': tab.name === modelValue,
          'fl-tabs__tab--disabled': tab.disabled,
          'fl-tabs__tab--closable': tab.closable
        }]"
        @click="handleTabClick(tab)"
      >
        <slot name="tab-label" :tab="tab">
          {{ tab.label }}
        </slot>
        <span class="fl-tabs__tab-indicator" :class="indicatorPositionClass" />
        <span v-if="tab.closable" class="fl-tabs__tab-close" @click.stop="handleTabClose(tab)">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
          </svg>
        </span>
      </div>
    </div>
    <div class="fl-tabs__content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, provide, type Ref } from 'vue'
import type { TabsProps, TabPaneProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<TabsProps>(), {
  modelValue: '',
  type: 'line',
  tabPosition: 'top',
  stretch: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [value: string | number]
  tabRemove: [name: string | number | undefined]
}>()

const tabs = ref<TabPaneProps[]>([])

const registerTab = (tab: TabPaneProps) => {
  tabs.value.push(tab)
}

const unregisterTab = (name: string | number) => {
  const index = tabs.value.findIndex(t => t.name === name)
  if (index > -1) {
    tabs.value.splice(index, 1)
  }
}

provide('registerTab', registerTab)
provide('unregisterTab', unregisterTab)
const activeTabRef = ref(props.modelValue)
provide<Ref<string | number>>('activeTab', activeTabRef)

const tabsClass = computed(() => {
  return classNames(
    'fl-tabs',
    `fl-tabs--${props.tabPosition}`,
    props.type === 'card' && `fl-tabs--card-${props.tabPosition}`
  )
})

const navClass = computed(() => {
  return classNames(
    'fl-tabs__nav',
    `fl-tabs__nav--${props.tabPosition}`,
    props.stretch && 'fl-tabs__nav--stretch'
  )
})

const indicatorPositionClass = computed(() => {
  return `fl-tabs__tab-indicator--${props.tabPosition}`
})

const handleTabClick = (tab: TabPaneProps) => {
  if (tab.disabled) return
  emit('update:modelValue', tab.name)
  emit('change', tab.name)
}

const handleTabClose = (tab: TabPaneProps) => {
  emit('tabRemove', tab.name)
}
</script>