import Col from './Col.vue'
import type { App } from 'vue'

Col.install = (app: App) => {
  app.component('FlCol', Col)
  app.component('Col', Col)
}

export default Col
export { Col }