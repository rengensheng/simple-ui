import Dropdown from './Dropdown.vue'
import DropdownItem from './DropdownItem.vue'
import type { App } from 'vue'

Dropdown.install = (app: App) => {
  app.component('FlDropdown', Dropdown)
  app.component('Dropdown', Dropdown)
  app.component('FlDropdownItem', DropdownItem)
  app.component('DropdownItem', DropdownItem)
}

DropdownItem.install = (app: App) => {
  app.component('FlDropdownItem', DropdownItem)
  app.component('DropdownItem', DropdownItem)
}

export default Dropdown
export { Dropdown, DropdownItem }
export * from '../../types'