import DatePicker from './DatePicker.vue'
import type { App } from 'vue'

DatePicker.install = (app: App) => {
  app.component('FlDatePicker', DatePicker)
  app.component('DatePicker', DatePicker)
}

export default DatePicker
export { DatePicker }
export * from '../../types'