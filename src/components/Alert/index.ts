import Alert from './Alert.vue'
import type { App } from 'vue'

Alert.install = (app: App) => {
  app.component('FlAlert', Alert)
  app.component('Alert', Alert)
}

export default Alert
export { Alert }
export * from '../../types'