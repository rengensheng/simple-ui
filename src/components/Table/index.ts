import Table from './Table.vue'
import type { App } from 'vue'

Table.install = (app: App) => {
  app.component('FlTable', Table)
  app.component('Table', Table)
}

export default Table
export { Table }
export * from '../../types'