import Checkbox from './Checkbox.vue'
import CheckboxGroup from './CheckboxGroup.vue'
import type { App } from 'vue'

Checkbox.install = (app: App) => {
  app.component('FlCheckbox', Checkbox)
  app.component('Checkbox', Checkbox)
  app.component('FlCheckboxGroup', CheckboxGroup)
  app.component('CheckboxGroup', CheckboxGroup)
}

CheckboxGroup.install = (app: App) => {
  app.component('FlCheckboxGroup', CheckboxGroup)
  app.component('CheckboxGroup', CheckboxGroup)
}

export default Checkbox
export { Checkbox, CheckboxGroup }
export * from '../../types'