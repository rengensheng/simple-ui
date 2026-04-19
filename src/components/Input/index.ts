import Input from './Input.vue'
import type { App } from 'vue'

Input.install = (app: App) => {
  app.component('FlInput', Input)
  app.component('Input', Input)
}

export default Input
export { Input }
export * from '../../types'