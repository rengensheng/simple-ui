import Menu from './Menu.vue'
import MenuItem from './MenuItem.vue'
import SubMenu from './SubMenu.vue'
import type { App } from 'vue'

Menu.install = (app: App) => {
  app.component('FlMenu', Menu)
  app.component('Menu', Menu)
  app.component('FlMenuItem', MenuItem)
  app.component('MenuItem', MenuItem)
  app.component('FlSubMenu', SubMenu)
  app.component('SubMenu', SubMenu)
}

MenuItem.install = (app: App) => {
  app.component('FlMenuItem', MenuItem)
  app.component('MenuItem', MenuItem)
}

SubMenu.install = (app: App) => {
  app.component('FlSubMenu', SubMenu)
  app.component('SubMenu', SubMenu)
}

export default Menu
export { Menu, MenuItem, SubMenu }
export * from '../../types'