import Tooltip from './Tooltip.vue'
import type { App } from 'vue'

Tooltip.install = (app: App) => {
  app.component('FlTooltip', Tooltip)
  app.component('Tooltip', Tooltip)
}

export default Tooltip
export { Tooltip }
export * from '../../types'