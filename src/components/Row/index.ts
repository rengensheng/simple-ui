import Row from './Row.vue'
import type { App } from 'vue'

Row.install = (app: App) => {
  app.component('FlRow', Row)
  app.component('Row', Row)
}

export default Row
export { Row }