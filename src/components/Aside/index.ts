import Aside from './Aside.vue'
import type { App } from 'vue'

Aside.install = (app: App) => {
  app.component('FlAside', Aside)
  app.component('Aside', Aside)
}

export default Aside
export { Aside }