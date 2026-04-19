<template>
  <div :class="emptyClass">
    <div class="fl-empty__image" :style="imageStyle">
      <slot name="image">
        <svg viewBox="0 0 64 41" fill="none">
          <g transform="translate(0 1)">
            <ellipse fill="var(--fl-gray-200)" cx="32" cy="33" rx="32" ry="7"/>
            <g fill-rule="evenodd" clip-rule="evenodd">
              <path d="M27 0c-7 0-10 3-12 6l-5 7h12l5-7c2-3 5-6 12-6h5V0h-5z" fill="var(--fl-gray-300)"/>
              <path d="M37 0c7 0 10 3 12 6l5 7h-12l-5-7c-2-3-5-6-12-6h-5V0h5z" fill="var(--fl-gray-300)"/>
            </g>
            <rect x="6" y="14" width="52" height="20" rx="3" fill="var(--fl-gray-100)" stroke="var(--fl-gray-200)" stroke-width="2"/>
            <rect x="21" y="18" width="22" height="8" rx="2" fill="var(--fl-gray-200)"/>
          </g>
        </svg>
      </slot>
    </div>
    <div class="fl-empty__description">
      <slot name="description">{{ description || '暂无数据' }}</slot>
    </div>
    <div v-if="$slots.footer" class="fl-empty__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { EmptyProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<EmptyProps>(), {
  image: '',
  imageSize: 100,
  description: '暂无数据'
})

const emptyClass = computed(() => {
  return classNames('fl-empty')
})

const imageStyle = computed(() => {
  return {
    width: addUnit(props.imageSize),
    height: addUnit(props.imageSize)
  }
})
</script>