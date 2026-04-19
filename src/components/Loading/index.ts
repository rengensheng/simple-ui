import Loading from './Loading.vue'
import type { App } from 'vue'

Loading.install = (app: App) => {
  app.component('FlLoading', Loading)
  app.component('Loading', Loading)
}

export default Loading
export { Loading }
export * from '../../types'