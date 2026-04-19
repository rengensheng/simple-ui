<template>
  <Teleport to="body" v-if="fullscreen">
    <Transition name="fl-loading-fade">
      <div v-if="visible" :class="loadingClass" :style="loadingStyle">
        <div class="fl-loading__spinner">
          <FlSpinner size="lg" />
          <span v-if="text" class="fl-loading__text">{{ text }}</span>
        </div>
      </div>
    </Transition>
  </Teleport>
  <div v-else :class="loadingClass" :style="loadingStyle">
    <Transition name="fl-loading-fade">
      <div v-if="visible" class="fl-loading__spinner">
        <FlSpinner size="lg" />
        <span v-if="text" class="fl-loading__text">{{ text }}</span>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { LoadingProps } from '../../types'
import { classNames } from '../../utils'
import FlSpinner from '../Spinner/Spinner.vue'

const props = withDefaults(defineProps<LoadingProps>(), {
  visible: false,
  text: '加载中...',
  spinner: true,
  background: 'rgba(255, 255, 255, 0.9)',
  fullscreen: false,
  lock: false
})

const loadingClass = computed(() => {
  return classNames(
    'fl-loading',
    props.fullscreen && 'fl-loading--fullscreen'
  )
})

const loadingStyle = computed(() => {
  return {
    backgroundColor: props.background
  }
})
</script>

<style>
.fl-loading-fade-enter-active,
.fl-loading-fade-leave-active {
  transition: opacity 0.25s ease;
}
.fl-loading-fade-enter-from,
.fl-loading-fade-leave-to {
  opacity: 0;
}
</style>