import Tag from './Tag.vue'
import type { App } from 'vue'

Tag.install = (app: App) => {
  app.component('FlTag', Tag)
  app.component('Tag', Tag)
}

export default Tag
export { Tag }
export * from '../../types'