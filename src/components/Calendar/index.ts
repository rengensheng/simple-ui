import Calendar from './Calendar.vue'
import type { App } from 'vue'

Calendar.install = (app: App) => {
  app.component('FlCalendar', Calendar)
  app.component('Calendar', Calendar)
}

export default Calendar
export { Calendar }
export * from '../../types'