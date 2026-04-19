import Avatar from './Avatar.vue'
import type { App } from 'vue'

Avatar.install = (app: App) => {
  app.component('FlAvatar', Avatar)
  app.component('Avatar', Avatar)
}

export default Avatar
export { Avatar }
export * from '../../types'