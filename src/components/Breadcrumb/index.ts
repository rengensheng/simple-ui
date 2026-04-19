import Breadcrumb from './Breadcrumb.vue'
import BreadcrumbItem from './BreadcrumbItem.vue'
import type { App } from 'vue'
import { ref, provide } from 'vue'

Breadcrumb.install = (app: App) => {
  app.component('FlBreadcrumb', Breadcrumb)
  app.component('Breadcrumb', Breadcrumb)
  app.component('FlBreadcrumbItem', BreadcrumbItem)
  app.component('BreadcrumbItem', BreadcrumbItem)
}

BreadcrumbItem.install = (app: App) => {
  app.component('FlBreadcrumbItem', BreadcrumbItem)
  app.component('BreadcrumbItem', BreadcrumbItem)
}

// 提供计数器支持
const breadcrumbItemCount = ref(0)
provide('breadcrumbItemCount', breadcrumbItemCount)

export default Breadcrumb
export { Breadcrumb, BreadcrumbItem }
export * from '../../types'