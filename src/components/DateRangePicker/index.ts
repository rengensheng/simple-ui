import DateRangePicker from './DateRangePicker.vue'
import type { App } from 'vue'

DateRangePicker.install = (app: App) => {
  app.component('FlDateRangePicker', DateRangePicker)
  app.component('DateRangePicker', DateRangePicker)
}

export default DateRangePicker
export { DateRangePicker }
export * from '../../types'