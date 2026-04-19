import Tabs from './Tabs.vue'
import TabPane from './TabPane.vue'
import type { App } from 'vue'

Tabs.install = (app: App) => {
  app.component('FlTabs', Tabs)
  app.component('Tabs', Tabs)
  app.component('FlTabPane', TabPane)
  app.component('TabPane', TabPane)
}

TabPane.install = (app: App) => {
  app.component('FlTabPane', TabPane)
  app.component('TabPane', TabPane)
}

export default Tabs
export { Tabs, TabPane }
export * from '../../types'