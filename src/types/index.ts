// ===========================================
// Fluent Lite UI - 类型定义
// ===========================================

// 基础类型
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type Type = 'primary' | 'secondary' | 'ghost' | 'text' | 'danger' | 'success' | 'warning'
export type Status = 'default' | 'success' | 'warning' | 'danger' | 'info'

// 基础属性类型 (不扩展 HTMLAttributes 以避免 Vue SFC 编译问题)
export interface BaseProps {
  class?: string
  style?: string | Record<string, string>
  id?: string
}

// Button 组件类型
export interface ButtonProps extends BaseProps {
  type?: 'primary' | 'ghost' | 'text' | 'danger' | 'success' | 'warning'
  size?: Size
  disabled?: boolean
  loading?: boolean
  block?: boolean
  iconPosition?: 'left' | 'right'
  icon?: unknown
}

// Input 组件类型
export interface InputProps extends BaseProps {
  modelValue?: string | number
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'search'
  size?: Size
  disabled?: boolean
  readonly?: boolean
  clearable?: boolean
  showPassword?: boolean
  status?: Status
  placeholder?: string
  maxlength?: number
  minlength?: number
  autocomplete?: string
  prefixIcon?: unknown
  suffixIcon?: unknown
}

// Badge 组件类型
export interface BadgeProps extends BaseProps {
  type?: 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
  value?: number | string
  max?: number
}

// Alert 组件类型
export interface AlertProps extends BaseProps {
  type?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  closable?: boolean
  showIcon?: boolean
  center?: boolean
}

// Checkbox 组件类型
export interface CheckboxProps extends BaseProps {
  modelValue?: boolean | (string | number)[]
  value?: string | number | boolean
  label?: string
  disabled?: boolean
  indeterminate?: boolean
}

// Radio 组件类型
export interface RadioProps extends BaseProps {
  modelValue?: string | number | boolean
  value?: string | number | boolean
  label?: string
  disabled?: boolean
}

// RadioGroup 组件类型
export interface RadioGroupProps extends BaseProps {
  modelValue?: string | number | boolean
  disabled?: boolean
  direction?: 'horizontal' | 'vertical'
}

// Switch 组件类型
export interface SwitchProps extends BaseProps {
  modelValue?: boolean
  disabled?: boolean
  loading?: boolean
  size?: 'sm' | 'md' | 'lg'
  activeText?: string
  inactiveText?: string
}

// Select 组件类型
export interface SelectProps extends BaseProps {
  modelValue?: string | number | object | (string | number | object)[]
  options?: SelectOption[]
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  multiple?: boolean
  searchable?: boolean
  size?: Size
  status?: Status
}

export interface SelectOption {
  value: string | number
  label: string
  disabled?: boolean
  children?: SelectOption[]
}

// Card 组件类型
export interface CardProps extends BaseProps {
  title?: string
  subtitle?: string
  shadow?: 'never' | 'hover' | 'always'
  bordered?: boolean
  hoverable?: boolean
}

// Divider 组件类型
export interface DividerProps extends BaseProps {
  direction?: 'horizontal' | 'vertical'
  contentPosition?: 'left' | 'center' | 'right'
  dashed?: boolean
}

// Spacer 组件类型
export interface SpacerProps extends BaseProps {
  size?: Size | number
  direction?: 'horizontal' | 'vertical'
}

// Modal 组件类型
export interface ModalProps extends BaseProps {
  modelValue?: boolean
  title?: string
  width?: string | number
  top?: string | number
  center?: boolean
  closable?: boolean
  closeOnClickModal?: boolean
  closeOnPressEscape?: boolean
  showClose?: boolean
}

// Tooltip 组件类型
export interface TooltipProps extends BaseProps {
  content?: string
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end'
  trigger?: 'hover' | 'click' | 'focus'
  disabled?: boolean
  visibleArrow?: boolean
}

// Progress 组件类型
export interface ProgressProps extends BaseProps {
  percentage?: number
  type?: 'line' | 'circle'
  strokeWidth?: number
  strokeLinecap?: 'round' | 'butt' | 'square'
  status?: 'success' | 'warning' | 'danger'
  color?: string | ((percentage: number) => string)
  showText?: boolean
  width?: number
}

// Spinner 组件类型
export interface SpinnerProps extends BaseProps {
  size?: Size | number
  color?: string
  thickness?: number
  speed?: 'slow' | 'normal' | 'fast'
}

// Tabs 组件类型
export interface TabsProps extends BaseProps {
  modelValue?: string | number
  type?: 'line' | 'card'
  tabPosition?: 'top' | 'bottom' | 'left' | 'right'
  stretch?: boolean
}

export interface TabPaneProps extends BaseProps {
  name?: string | number
  label?: string
  disabled?: boolean
  closable?: boolean
}

// Breadcrumb 组件类型
export interface BreadcrumbProps extends BaseProps {
  separator?: string
}

export interface BreadcrumbItemProps extends BaseProps {
  to?: string | { path?: string }
  replace?: boolean
}

// Tag 组件类型
export interface TagProps extends BaseProps {
  type?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: Size
  closable?: boolean
  hit?: boolean
  effect?: 'light' | 'dark' | 'plain'
  round?: boolean
}

// Avatar 组件类型
export interface AvatarProps extends BaseProps {
  src?: string
  alt?: string
  size?: Size | number
  shape?: 'circle' | 'square'
  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
}

// Skeleton 组件类型
export interface SkeletonProps extends BaseProps {
  loading?: boolean
  animated?: boolean
  rows?: number
  rowsWidth?: (string | number)[]
  avatar?: boolean
  avatarSize?: Size | number
}

// Empty 组件类型
export interface EmptyProps extends BaseProps {
  image?: string
  imageSize?: number
  description?: string
}

// ========== 新增组件类型 ==========

// Table 表格组件类型
export interface TableColumn {
  key: string
  title?: string
  width?: string | number
  minWidth?: string | number
  fixed?: 'left' | 'right'
  align?: 'left' | 'center' | 'right'
  sortable?: boolean | 'custom'
  ellipsis?: boolean
  render?: (row: TableRow, column: TableColumn, index: number) => unknown
}

export interface TableRow {
  id?: string | number
  [key: string]: unknown
}

export interface TableProps extends BaseProps {
  columns?: TableColumn[]
  data?: TableRow[]
  rowKey?: string | ((row: TableRow) => string | number)
  bordered?: boolean
  striped?: boolean
  hoverable?: boolean
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  emptyText?: string
  maxHeight?: string | number
  fixedHeader?: boolean
  showHeader?: boolean
  rowClassName?: string | ((row: TableRow, index: number) => string)
}

// Form 表单组件类型
export interface FormItemProps extends BaseProps {
  label?: string
  labelWidth?: string | number
  labelPosition?: 'left' | 'right' | 'top'
  required?: boolean
  rules?: FormRule[]
  prop?: string
  size?: Size
  error?: string
  showMessage?: boolean
  inline?: boolean
}

export interface FormRule {
  required?: boolean
  message?: string
  trigger?: 'blur' | 'change' | 'submit'
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (value: unknown, rule: FormRule, callback: (error?: string) => void) => void
}

export interface FormProps extends BaseProps {
  model?: Record<string, unknown>
  rules?: Record<string, FormRule[]>
  labelWidth?: string | number
  labelPosition?: 'left' | 'right' | 'top'
  size?: Size
  inline?: boolean
  disabled?: boolean
}

// Pagination 分页组件类型
export interface PaginationProps extends BaseProps {
  total?: number
  pageSize?: number
  currentPage?: number
  pageSizes?: number[]
  layout?: 'total' | 'sizes' | 'prev' | 'pager' | 'next' | 'jump'
  pagerCount?: number
  size?: Size
  background?: boolean
  disabled?: boolean
  showTotal?: boolean
  showSizes?: boolean
  showJump?: boolean
}

// Calendar 日历组件类型
export interface CalendarProps extends BaseProps {
  modelValue?: Date
  firstDayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  minDate?: Date
  maxDate?: Date
  disabledDate?: (date: Date) => boolean
  showHeader?: boolean
  showWeekNumbers?: boolean
}

export interface CalendarDay {
  date: Date
  day: number
  month: number
  year: number
  isToday: boolean
  isSelected: boolean
  isDisabled: boolean
  isCurrentMonth: boolean
  weekNumber?: number
}

// DatePicker 日期选择组件类型
export interface DatePickerProps extends BaseProps {
  modelValue?: Date | string
  type?: 'date' | 'datetime' | 'month' | 'year'
  format?: string
  valueFormat?: string
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  size?: Size
  editable?: boolean
  minDate?: Date | string
  maxDate?: Date | string
  disabledDate?: (date: Date) => boolean
}

// DateRangePicker 日期范围选择组件类型
export interface DateRangePickerProps extends BaseProps {
  modelValue?: [Date | string, Date | string] | null
  type?: 'daterange' | 'datetimerange'
  format?: string
  valueFormat?: string
  startPlaceholder?: string
  endPlaceholder?: string
  disabled?: boolean
  clearable?: boolean
  size?: Size
  rangeSeparator?: string
  minDate?: Date | string
  maxDate?: Date | string
  disabledDate?: (date: Date) => boolean
}

// TimePicker 时间选择组件类型
export interface TimePickerProps extends BaseProps {
  modelValue?: Date | string
  type?: 'time' | 'timerange'
  format?: string
  valueFormat?: string
  placeholder?: string
  startPlaceholder?: string
  endPlaceholder?: string
  disabled?: boolean
  clearable?: boolean
  size?: Size
  editable?: boolean
  isRange?: boolean
  minTime?: string
  maxTime?: string
  step?: number
}

// Loading 加载组件类型
export interface LoadingProps extends BaseProps {
  visible?: boolean
  text?: string
  spinner?: boolean
  background?: string
  fullscreen?: boolean
  lock?: boolean
}

// Menu 菜单组件类型
export interface MenuItem {
  id?: string | number
  title?: string
  icon?: unknown
  path?: string
  disabled?: boolean
  children?: MenuItem[]
}

export interface MenuProps extends BaseProps {
  items?: MenuItem[]
  mode?: 'horizontal' | 'vertical'
  collapse?: boolean
  defaultActive?: string | number
  active?: string | number
  size?: Size
  theme?: 'light' | 'dark'
  accordion?: boolean
  router?: boolean
}

export interface MenuItemProps extends BaseProps {
  item?: MenuItem
  index?: string | number
  disabled?: boolean
  showIcon?: boolean
}

export interface SubMenuProps extends BaseProps {
  item?: MenuItem
  index?: string | number
  disabled?: boolean
  showIcon?: boolean
}

// Dropdown 下拉菜单组件类型
export interface DropdownItem {
  value?: string | number
  label?: string
  icon?: unknown
  disabled?: boolean
  divided?: boolean
  children?: DropdownItem[]
}

export interface DropdownProps extends BaseProps {
  items?: DropdownItem[]
  trigger?: 'hover' | 'click' | 'contextmenu'
  placement?: 'top' | 'bottom' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  disabled?: boolean
  visibleArrow?: boolean
  hideOnClick?: boolean
}

export interface DropdownItemProps extends BaseProps {
  item?: DropdownItem
  disabled?: boolean
  divided?: boolean
}

// ===========================================
// 布局组件类型
// ===========================================

// Container 容器
export interface ContainerProps extends BaseProps {
  direction?: 'horizontal' | 'vertical'
  fluid?: boolean
}

// Header 头部
export interface HeaderProps extends BaseProps {
  height?: number | string
}

// Aside 侧边栏
export interface AsideProps extends BaseProps {
  width?: number | string
  collapsed?: boolean
  collapsedWidth?: number | string
}

// Main 主内容
export interface MainProps extends BaseProps {}

// Footer 底部
export interface FooterProps extends BaseProps {
  height?: number | string
}

// Row 行
export interface RowProps extends BaseProps {
  gutter?: number
  justify?: 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'
  align?: 'top' | 'middle' | 'bottom' | 'stretch'
  wrap?: boolean
  tag?: string
}

// Col 列
export interface ColProps extends BaseProps {
  span?: number
  offset?: number
  push?: number
  pull?: number
  xs?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
  tag?: string
}

// ===========================================
// Message 消息提示类型
// ===========================================
export type MessageType = 'info' | 'success' | 'warning' | 'danger'

export interface MessageProps extends BaseProps {
  message: string
  type?: MessageType
  duration?: number
  showClose?: boolean
  center?: boolean
  offset?: number
}

export interface MessageInstance {
  id?: string
  close?: () => void
  $el?: HTMLElement
}

// ===========================================
// Notification 消息通知类型
// ===========================================
export type NotificationPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'

export interface NotificationProps extends BaseProps {
  title: string
  message?: string
  type?: MessageType
  duration?: number
  position?: NotificationPosition
  offset?: number
  showClose?: boolean
}

export interface NotificationInstance {
  id?: string
  position?: string
  close?: () => void
  $el?: HTMLElement
}