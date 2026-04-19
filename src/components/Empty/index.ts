import Empty from './Empty.vue'
import type { App } from 'vue'

Empty.install = (app: App) => {
  app.component('FlEmpty', Empty)
  app.component('Empty', Empty)
}

export default Empty
export { Empty }
export * from '../../types'