import Footer from './Footer.vue'
import type { App } from 'vue'

Footer.install = (app: App) => {
  app.component('FlFooter', Footer)
  app.component('Footer', Footer)
}

export default Footer
export { Footer }