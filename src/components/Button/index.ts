import Button from './Button.vue'
import type { App } from 'vue'

Button.install = (app: App) => {
  app.component('FlButton', Button)
  app.component('Button', Button)
}

export default Button
export { Button }
export * from '../../types'