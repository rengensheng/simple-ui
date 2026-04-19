import { createApp, h } from 'vue'
import MessageComponent from './Message.vue'
import type { MessageProps, MessageInstance } from '../../types'

// 消息容器
let messageContainer: HTMLElement | null = null
let seed = 0

// 获取或创建容器
const getContainer = (): HTMLElement => {
  if (!messageContainer) {
    messageContainer = document.createElement('div')
    messageContainer.className = 'fl-message-container'
    document.body.appendChild(messageContainer)
  }
  return messageContainer
}

// 创建消息
const createMessage = (options: MessageProps): MessageInstance => {
  const id = `message_${seed++}`
  const container = document.createElement('div')
  container.id = id
  getContainer().appendChild(container)

  const app = createApp({
    render() {
      return h(MessageComponent, {
        ...options,
        onClose: () => {
          closeMessage(instance)
        },
        onDestroy: () => {
          app.unmount()
          container.remove()
          // 如果容器为空，移除容器
          if (messageContainer && messageContainer.children.length === 0) {
            messageContainer.remove()
            messageContainer = null
          }
        }
      })
    }
  })

  const instance = app.mount(container) as unknown as MessageInstance
  instance.id = id

  return instance
}

// 关闭消息
const closeMessage = (instance: MessageInstance) => {
  // 不需要额外处理，组件自己会销毁
}

// Message 服务函数
const Message = (options: MessageProps | string): MessageInstance => {
  if (typeof options === 'string') {
    options = { message: options }
  }
  return createMessage(options as MessageProps)
}

// 快捷方法
Message.success = (message: string, options?: Partial<MessageProps>) =>
  Message({ ...options, message, type: 'success' })

Message.warning = (message: string, options?: Partial<MessageProps>) =>
  Message({ ...options, message, type: 'warning' })

Message.danger = (message: string, options?: Partial<MessageProps>) =>
  Message({ ...options, message, type: 'danger' })

Message.info = (message: string, options?: Partial<MessageProps>) =>
  Message({ ...options, message, type: 'info' })

Message.closeAll = () => {
  if (messageContainer) {
    messageContainer.innerHTML = ''
    messageContainer.remove()
    messageContainer = null
  }
}

export default Message
export { Message }