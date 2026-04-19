import Badge from './Badge.vue'
import type { App } from 'vue'

Badge.install = (app: App) => {
  app.component('FlBadge', Badge)
  app.component('Badge', Badge)
}

export default Badge
export { Badge }
export * from '../../types'