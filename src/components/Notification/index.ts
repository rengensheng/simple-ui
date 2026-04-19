import { createApp, h, ref } from 'vue'
import NotificationComponent from './Notification.vue'
import type { NotificationProps, NotificationInstance } from '../../types'

// 通知队列 - 按 position 分组
const notifications = ref<Record<string, NotificationInstance[]>>({
  'top-right': [],
  'top-left': [],
  'bottom-right': [],
  'bottom-left': []
})
let seed = 0

// 创建通知
const createNotification = (options: NotificationProps): NotificationInstance => {
  const id = `notification_${seed++}`
  const position = options.position || 'top-right'
  const container = document.createElement('div')
  container.id = id
  document.body.appendChild(container)

  const app = createApp({
    render() {
      return h(NotificationComponent, {
        ...options,
        offset: calculateOffset(position),
        onClose: () => {
          closeNotification(instance)
        },
        onDestroy: () => {
          app.unmount()
          container.remove()
        }
      })
    }
  })

  const instance = app.mount(container) as unknown as NotificationInstance
  instance.id = id
  instance.position = position
  
  // 存储实例
  notifications.value[position].push(instance)

  return instance
}

// 计算偏移量
const calculateOffset = (position: string): number => {
  let offset = 20
  const list = notifications.value[position] || []
  list.forEach((n) => {
    offset += (n.$el?.offsetHeight || 80) + 16
  })
  return offset
}

// 关闭通知
const closeNotification = (instance: NotificationInstance) => {
  const position = instance.position || 'top-right'
  const list = notifications.value[position]
  const index = list.findIndex((n) => n.id === instance.id)
  if (index > -1) {
    list.splice(index, 1)
  }
}

// Notification 服务函数
const Notification = (options: NotificationProps): NotificationInstance => {
  return createNotification(options)
}

// 快捷方法
Notification.success = (title: string, message?: string, options?: Partial<NotificationProps>) => 
  Notification({ ...options, title, message, type: 'success' })

Notification.warning = (title: string, message?: string, options?: Partial<NotificationProps>) => 
  Notification({ ...options, title, message, type: 'warning' })

Notification.danger = (title: string, message?: string, options?: Partial<NotificationProps>) => 
  Notification({ ...options, title, message, type: 'danger' })

Notification.info = (title: string, message?: string, options?: Partial<NotificationProps>) => 
  Notification({ ...options, title, message, type: 'info' })

Notification.closeAll = () => {
  Object.values(notifications.value).forEach((list) => {
    list.forEach((instance) => {
      instance.close?.()
    })
    list.length = 0
  })
}

export default Notification
export { Notification }