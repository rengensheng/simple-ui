import { createApp, h, ref } from 'vue'
import MessageComponent from './Message.vue'
import type { MessageProps, MessageType, MessageInstance } from '../../types'

// 消息队列
const messages = ref<MessageInstance[]>([])
let seed = 0

// 创建消息
const createMessage = (options: MessageProps): MessageInstance => {
  const id = `message_${seed++}`
  const container = document.createElement('div')
  container.id = id
  document.body.appendChild(container)

  const app = createApp({
    render() {
      return h(MessageComponent, {
        ...options,
        offset: calculateOffset(),
        onClose: () => {
          closeMessage(instance)
        },
        onDestroy: () => {
          app.unmount()
          container.remove()
        }
      })
    }
  })

  const instance = app.mount(container) as unknown as MessageInstance
  instance.id = id
  
  // 存储实例以计算偏移
  messages.value.push(instance)

  return instance
}

// 计算偏移量
const calculateOffset = (): number => {
  let offset = 20
  messages.value.forEach((msg) => {
    offset += (msg.$el?.offsetHeight || 40) + 16
  })
  return offset
}

// 关闭消息
const closeMessage = (instance: MessageInstance) => {
  const index = messages.value.findIndex((msg) => msg.id === instance.id)
  if (index > -1) {
    messages.value.splice(index, 1)
  }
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
  messages.value.forEach((instance) => {
    instance.close?.()
  })
  messages.value = []
}

export default Message
export { Message }