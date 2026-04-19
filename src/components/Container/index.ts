import Container from './Container.vue'
import type { App } from 'vue'

Container.install = (app: App) => {
  app.component('FlContainer', Container)
  app.component('Container', Container)
}

export default Container
export { Container }