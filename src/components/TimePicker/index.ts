import TimePicker from './TimePicker.vue'
import type { App } from 'vue'

TimePicker.install = (app: App) => {
  app.component('FlTimePicker', TimePicker)
  app.component('TimePicker', TimePicker)
}

export default TimePicker
export { TimePicker }
export * from '../../types'