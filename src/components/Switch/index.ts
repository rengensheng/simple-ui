import Switch from './Switch.vue'
import type { App } from 'vue'

Switch.install = (app: App) => {
  app.component('FlSwitch', Switch)
  app.component('Switch', Switch)
}

export default Switch
export { Switch }
export * from '../../types'