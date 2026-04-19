// ===========================================
// Fluent Lite UI - 入口文件
// ===========================================

import type { App, Plugin } from 'vue'

// 导入样式
import './styles/index.scss'

// 导入组件
import { Button } from './components/Button'
import { Input } from './components/Input'
import { Badge } from './components/Badge'
import { Alert } from './components/Alert'
import { Checkbox, CheckboxGroup } from './components/Checkbox'
import { Radio, RadioGroup } from './components/Radio'
import { Switch } from './components/Switch'
import { Select } from './components/Select'
import { Card } from './components/Card'
import { Divider } from './components/Divider'
import { Spacer } from './components/Spacer'
import { Modal } from './components/Modal'
import { Tooltip } from './components/Tooltip'
import { Progress } from './components/Progress'
import { Spinner } from './components/Spinner'
import { Tabs, TabPane } from './components/Tabs'
import { Breadcrumb, BreadcrumbItem } from './components/Breadcrumb'
import { Tag } from './components/Tag'
import { Avatar } from './components/Avatar'
import { Skeleton } from './components/Skeleton'
import { Empty } from './components/Empty'
import { Table } from './components/Table'
import { Form, FormItem } from './components/Form'
import { Pagination } from './components/Pagination'
import { Calendar } from './components/Calendar'
import { DatePicker } from './components/DatePicker'
import { DateRangePicker } from './components/DateRangePicker'
import { TimePicker } from './components/TimePicker'
import { Loading } from './components/Loading'
import { Menu, MenuItem, SubMenu } from './components/Menu'
import { Dropdown, DropdownItem } from './components/Dropdown'
import { Container } from './components/Container'
import { Header } from './components/Header'
import { Aside } from './components/Aside'
import { Main } from './components/Main'
import { Footer } from './components/Footer'
import { Row } from './components/Row'
import { Col } from './components/Col'
import { Message } from './components/Message'
import { Notification } from './components/Notification'

// 导出类型
export * from './types'

// 导出工具
export * from './utils'

// 导出 hooks
export * from './hooks'

// 组件列表
const components: Record<string, unknown>[] = [
  Button,
  Input,
  Badge,
  Alert,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Switch,
  Select,
  Card,
  Divider,
  Spacer,
  Modal,
  Tooltip,
  Progress,
  Spinner,
  Tabs,
  TabPane,
  Breadcrumb,
  BreadcrumbItem,
  Tag,
  Avatar,
  Skeleton,
  Empty,
  Table,
  Form,
  FormItem,
  Pagination,
  Calendar,
  DatePicker,
  DateRangePicker,
  TimePicker,
  Loading,
  Menu,
  MenuItem,
  SubMenu,
  Dropdown,
  DropdownItem,
  Container,
  Header,
  Aside,
  Main,
  Footer,
  Row,
  Col
]

// 安装函数
const install = (app: App): void => {
  components.forEach((component) => {
    if (component && typeof component === 'object' && 'install' in component) {
      app.use(component as Plugin)
    } else if (component && typeof component === 'object' && 'name' in component) {
      app.component((component as { name: string }).name, component)
    }
  })
}

// 默认导出
const FluentLiteUI: Plugin & { version: string } = {
  install,
  version: '1.0.0'
}

export default FluentLiteUI

// 单独导出组件
export {
  Button,
  Input,
  Badge,
  Alert,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Switch,
  Select,
  Card,
  Divider,
  Spacer,
  Modal,
  Tooltip,
  Progress,
  Spinner,
  Tabs,
  TabPane,
  Breadcrumb,
  BreadcrumbItem,
  Tag,
  Avatar,
  Skeleton,
  Empty,
  Table,
  Form,
  FormItem,
  Pagination,
  Calendar,
  DatePicker,
  DateRangePicker,
  TimePicker,
  Loading,
  Menu,
  MenuItem,
  SubMenu,
  Dropdown,
  DropdownItem,
  Container,
  Header,
  Aside,
  Main,
  Footer,
  Row,
  Col,
  Message,
  Notification
}