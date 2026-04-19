import Divider from './Divider.vue'
import type { App } from 'vue'

Divider.install = (app: App) => {
  app.component('FlDivider', Divider)
  app.component('Divider', Divider)
}

export default Divider
export { Divider }
export * from '../../types'