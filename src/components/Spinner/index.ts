import Spinner from './Spinner.vue'
import type { App } from 'vue'

Spinner.install = (app: App) => {
  app.component('FlSpinner', Spinner)
  app.component('Spinner', Spinner)
}

export default Spinner
export { Spinner }
export * from '../../types'