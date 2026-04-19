import Skeleton from './Skeleton.vue'
import type { App } from 'vue'

Skeleton.install = (app: App) => {
  app.component('FlSkeleton', Skeleton)
  app.component('Skeleton', Skeleton)
}

export default Skeleton
export { Skeleton }
export * from '../../types'