import { createApp, h } from 'vue'
import NotificationComponent from './Notification.vue'
import type { NotificationProps, NotificationInstance } from '../../types'

// 通知容器
let container: HTMLElement | null = null
let seed = 0

// 获取或创建容器
const getContainer = (): HTMLElement => {
  if (!container) {
    container = document.createElement('div')
    container.className = 'fl-notification-container fl-notification-container--top-right'
    document.body.appendChild(container)
  }
  return container
}

// 创建通知
const createNotification = (options: NotificationProps): NotificationInstance => {
  const id = `notification_${seed++}`
  const wrapper = document.createElement('div')
  wrapper.id = id
  getContainer().appendChild(wrapper)

  const app = createApp({
    render() {
      return h(NotificationComponent, {
        ...options,
        onClose: () => {
          closeNotification(instance)
        },
        onDestroy: () => {
          app.unmount()
          wrapper.remove()
          // 如果容器为空，移除容器
          if (container && container.children.length === 0) {
            container.remove()
            container = null
          }
        }
      })
    }
  })

  const instance = app.mount(wrapper) as unknown as NotificationInstance
  instance.id = id

  return instance
}

// 关闭通知
const closeNotification = (instance: NotificationInstance) => {
  // 组件自己会销毁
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
  if (container) {
    container.innerHTML = ''
    container.remove()
    container = null
  }
}

export default Notification
export { Notification }