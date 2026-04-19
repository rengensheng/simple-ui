import Modal from './Modal.vue'
import type { App } from 'vue'

Modal.install = (app: App) => {
  app.component('FlModal', Modal)
  app.component('Modal', Modal)
}

export default Modal
export { Modal }
export * from '../../types'