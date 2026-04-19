import Header from './Header.vue'
import type { App } from 'vue'

Header.install = (app: App) => {
  app.component('FlHeader', Header)
  app.component('Header', Header)
}

export default Header
export { Header }