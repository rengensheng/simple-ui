<template>
  <span class="fl-breadcrumb__item">
    <a
      v-if="to"
      :class="['fl-breadcrumb__item__link', { 'fl-breadcrumb__item__link--active': isLast }]"
      :href="computedTo"
      @click="handleClick"
    >
      <slot />
    </a>
    <span
      v-else
      :class="['fl-breadcrumb__item__link', { 'fl-breadcrumb__item__link--active': isLast }]"
    >
      <slot />
    </span>
    <span class="fl-breadcrumb__item__separator">{{ separator }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, inject, ref, type Ref } from 'vue'
import type { BreadcrumbItemProps } from '../../types'

const props = withDefaults(defineProps<BreadcrumbItemProps>(), {
  to: '',
  replace: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const separator = inject<string>('separator', '/')
const breadcrumbItems = inject<Ref<number>>('breadcrumbItemCount', ref(0))
const itemIndex = ref(breadcrumbItems.value)

breadcrumbItems.value++

const isLast = computed(() => {
  return itemIndex.value === breadcrumbItems.value - 1
})

const computedTo = computed(() => {
  if (typeof props.to === 'string') return props.to
  if (props.to && typeof props.to === 'object' && 'path' in props.to) {
    return props.to.path
  }
  return ''
})

const handleClick = (event: MouseEvent) => {
  emit('click', event)
  if (props.to && props.replace) {
    event.preventDefault()
    window.history.replaceState({}, '', computedTo.value)
  }
}
</script>