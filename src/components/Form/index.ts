import Form from './Form.vue'
import FormItem from './FormItem.vue'
import type { App } from 'vue'

Form.install = (app: App) => {
  app.component('FlForm', Form)
  app.component('Form', Form)
  app.component('FlFormItem', FormItem)
  app.component('FormItem', FormItem)
}

FormItem.install = (app: App) => {
  app.component('FlFormItem', FormItem)
  app.component('FormItem', FormItem)
}

export default Form
export { Form, FormItem }
export * from '../../types'