import Spacer from './Spacer.vue'
import type { App } from 'vue'

Spacer.install = (app: App) => {
  app.component('FlSpacer', Spacer)
  app.component('Spacer', Spacer)
}

export default Spacer
export { Spacer }
export * from '../../types'