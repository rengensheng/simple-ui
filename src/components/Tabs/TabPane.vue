<template>
  <div
    v-if="isActive"
    :class="['fl-tabs__panel', { 'fl-tabs__panel--active': isActive }]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, type Ref } from 'vue'
import type { TabPaneProps } from '../../types'
import { generateId } from '../../utils'

const props = withDefaults(defineProps<TabPaneProps>(), {
  name: '',
  label: '',
  disabled: false,
  closable: false
})

const registerTab = inject<(tab: TabPaneProps) => void>('registerTab')
const unregisterTab = inject<(name: string | number) => void>('unregisterTab')
const activeTab = inject<Ref<string | number>>('activeTab')

const tabName = props.name || generateId('tab')

const isActive = computed(() => {
  return activeTab?.value === tabName
})

onMounted(() => {
  registerTab?.({
    name: tabName,
    label: props.label,
    disabled: props.disabled,
    closable: props.closable
  })
})

onUnmounted(() => {
  unregisterTab?.(tabName)
})
</script>