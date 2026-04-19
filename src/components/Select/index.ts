import Select from './Select.vue'
import type { App } from 'vue'

Select.install = (app: App) => {
  app.component('FlSelect', Select)
  app.component('Select', Select)
}

export default Select
export { Select }
export * from '../../types'