import Card from './Card.vue'
import type { App } from 'vue'

Card.install = (app: App) => {
  app.component('FlCard', Card)
  app.component('Card', Card)
}

export default Card
export { Card }
export * from '../../types'