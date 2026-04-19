import Pagination from './Pagination.vue'
import type { App } from 'vue'

Pagination.install = (app: App) => {
  app.component('FlPagination', Pagination)
  app.component('Pagination', Pagination)
}

export default Pagination
export { Pagination }
export * from '../../types'