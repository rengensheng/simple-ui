import Radio from './Radio.vue'
import RadioGroup from './RadioGroup.vue'
import type { App } from 'vue'

Radio.install = (app: App) => {
  app.component('FlRadio', Radio)
  app.component('Radio', Radio)
  app.component('FlRadioGroup', RadioGroup)
  app.component('RadioGroup', RadioGroup)
}

RadioGroup.install = (app: App) => {
  app.component('FlRadioGroup', RadioGroup)
  app.component('RadioGroup', RadioGroup)
}

export default Radio
export { Radio, RadioGroup }
export * from '../../types'