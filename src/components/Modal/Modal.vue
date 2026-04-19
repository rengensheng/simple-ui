<template>
  <Teleport to="body">
    <Transition name="fl-modal">
      <div v-if="modelValue" :class="modalClass" @click.self="handleOverlayClick">
        <div class="fl-modal__overlay" />
        <div class="fl-modal__dialog" :style="dialogStyle">
          <div v-if="title || $slots.header" class="fl-modal__header">
            <div class="fl-modal__title">{{ title }}</div>
            <span v-if="showClose" class="fl-modal__close" @click="handleClose">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/>
              </svg>
            </span>
          </div>
          <div class="fl-modal__body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="fl-modal__footer">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted } from 'vue'
import type { ModalProps } from '../../types'
import { classNames, addUnit } from '../../utils'

const props = withDefaults(defineProps<ModalProps>(), {
  modelValue: false,
  title: '',
  width: 520,
  top: 100,
  center: false,
  closable: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  showClose: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
}>()

const modalClass = computed(() => {
  return classNames(
    'fl-modal',
    props.center && 'fl-modal--center'
  )
})

const dialogStyle = computed(() => {
  return {
    width: addUnit(props.width),
    marginTop: addUnit(props.top)
  }
})

const handleClose = () => {
  emit('update:modelValue', false)
  emit('close')
}

const handleOverlayClick = () => {
  if (props.closeOnClickModal) {
    handleClose()
  }
}

// ESC 键关闭
const handleKeydown = (event: KeyboardEvent) => {
  if (props.closeOnPressEscape && event.key === 'Escape' && props.modelValue) {
    handleClose()
  }
}

watch(() => props.modelValue, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style>
.fl-modal-enter-active,
.fl-modal-leave-active {
  transition: opacity 0.25s ease;
}
.fl-modal-enter-from,
.fl-modal-leave-to {
  opacity: 0;
}
</style>