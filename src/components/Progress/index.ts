import Progress from './Progress.vue'
import type { App } from 'vue'

Progress.install = (app: App) => {
  app.component('FlProgress', Progress)
  app.component('Progress', Progress)
}

export default Progress
export { Progress }
export * from '../../types'