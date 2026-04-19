import Main from './Main.vue'
import type { App } from 'vue'

Main.install = (app: App) => {
  app.component('FlMain', Main)
  app.component('Main', Main)
}

export default Main
export { Main }