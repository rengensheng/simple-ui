<template>
  <div class="docs-container">
    <header class="docs-header">
      <h1>Fluent Lite UI</h1>
      <p class="subtitle">轻量级、可定制的 Vue 3 组件库</p>
      <div class="theme-selector">
        <span>主题切换：</span>
        <FlButton type="ghost" size="sm" @click="setTheme('default')">默认</FlButton>
        <FlButton type="ghost" size="sm" @click="setTheme('ocean')">海洋</FlButton>
        <FlButton type="ghost" size="sm" @click="setTheme('forest')">森林</FlButton>
        <FlButton type="ghost" size="sm" @click="setTheme('sunset')">日落</FlButton>
        <FlButton type="ghost" size="sm" @click="setTheme('purple')">紫罗兰</FlButton>
      </div>
    </header>

    <nav class="docs-nav">
      <a href="#buttons">Button 按钮</a>
      <a href="#inputs">Input 输入框</a>
      <a href="#badges">Badge 徽章</a>
      <a href="#alerts">Alert 提示</a>
      <a href="#forms">表单组件</a>
      <a href="#layouts">布局组件</a>
      <a href="#feedback">反馈组件</a>
      <a href="#navigation">导航组件</a>
      <a href="#table">Table 表格</a>
      <a href="#form">Form 表单</a>
      <a href="#pagination">Pagination 分页</a>
      <a href="#calendar">Calendar 日历</a>
      <a href="#datepicker">日期时间</a>
      <a href="#loading">Loading 加载</a>
      <a href="#menu">Menu 菜单</a>
      <a href="#dropdown">Dropdown 下拉</a>
      <a href="#others">其他组件</a>
    </nav>

    <main class="docs-main">
      <!-- Buttons -->
      <section id="buttons" class="docs-section">
        <h2>Button 按钮</h2>
        <p class="section-desc">轻量级按钮组件，支持多种类型和尺寸</p>
        
        <div class="demo-block">
          <h3>类型</h3>
          <div class="btn-group">
            <FlButton type="primary">Primary</FlButton>
            <FlButton type="ghost">Ghost</FlButton>
            <FlButton type="text">Text Link</FlButton>
            <FlButton type="success">Success</FlButton>
            <FlButton type="warning">Warning</FlButton>
            <FlButton type="danger">Danger</FlButton>
          </div>
        </div>

        <div class="demo-block">
          <h3>尺寸</h3>
          <div class="btn-group">
            <FlButton type="primary" size="xs">XS</FlButton>
            <FlButton type="primary" size="sm">SM</FlButton>
            <FlButton type="primary" size="md">MD</FlButton>
            <FlButton type="primary" size="lg">LG</FlButton>
            <FlButton type="primary" size="xl">XL</FlButton>
          </div>
        </div>

        <div class="demo-block">
          <h3>状态</h3>
          <div class="btn-group">
            <FlButton type="primary" loading>加载中</FlButton>
            <FlButton type="primary" disabled>禁用</FlButton>
            <FlButton type="ghost" disabled>禁用</FlButton>
          </div>
        </div>
      </section>

      <!-- Inputs -->
      <section id="inputs" class="docs-section">
        <h2>Input 输入框</h2>
        <p class="section-desc">基础输入框组件，支持清除、密码切换等功能</p>
        
        <div class="demo-block">
          <h3>基础</h3>
          <div class="input-group">
            <FlInput v-model="inputValue" placeholder="请输入内容" />
            <FlInput v-model="inputValue" placeholder="带清除按钮" clearable />
            <FlInput v-model="passwordValue" type="password" placeholder="密码输入" show-password />
          </div>
        </div>

        <div class="demo-block">
          <h3>状态</h3>
          <div class="input-group">
            <FlInput placeholder="成功状态" status="success" />
            <FlInput placeholder="警告状态" status="warning" />
            <FlInput placeholder="错误状态" status="danger" />
            <FlInput placeholder="禁用状态" disabled />
          </div>
        </div>
      </section>

      <!-- Badges -->
      <section id="badges" class="docs-section">
        <h2>Badge 徽章</h2>
        <p class="section-desc">用于标记状态或计数的小型标签</p>
        
        <div class="demo-block">
          <h3>类型</h3>
          <div class="badge-group">
            <FlBadge>Default</FlBadge>
            <FlBadge type="primary">Primary</FlBadge>
            <FlBadge type="success">Success</FlBadge>
            <FlBadge type="danger">Danger</FlBadge>
            <FlBadge type="warning">Warning</FlBadge>
          </div>
        </div>

        <div class="demo-block">
          <h3>圆点徽章</h3>
          <div class="badge-group">
            <FlBadge dot type="primary" />
            <FlBadge dot type="success" />
            <FlBadge dot type="danger" />
            <FlBadge dot type="warning" />
          </div>
        </div>
      </section>

      <!-- Alerts -->
      <section id="alerts" class="docs-section">
        <h2>Alert 提示</h2>
        <p class="section-desc">用于展示重要信息的提示组件</p>
        
        <div class="demo-block">
          <h3>类型</h3>
          <FlAlert type="info">这是一条信息提示</FlAlert>
          <FlSpacer size="sm" />
          <FlAlert type="success">这是一条成功提示</FlAlert>
          <FlSpacer size="sm" />
          <FlAlert type="warning">这是一条警告提示</FlAlert>
          <FlSpacer size="sm" />
          <FlAlert type="danger">这是一条错误提示</FlAlert>
        </div>

        <div class="demo-block">
          <h3>可关闭</h3>
          <FlAlert type="info" closable>这是一条可以关闭的提示</FlAlert>
        </div>
      </section>

      <!-- Forms -->
      <section id="forms" class="docs-section">
        <h2>表单组件</h2>
        <p class="section-desc">Checkbox、Radio、Switch、Select 等表单控件</p>
        
        <div class="demo-block">
          <h3>Checkbox 复选框</h3>
          <FlCheckboxGroup v-model="checkboxValues" direction="horizontal">
            <FlCheckbox value="apple" label="苹果" />
            <FlCheckbox value="banana" label="香蕉" />
            <FlCheckbox value="orange" label="橙子" />
          </FlCheckboxGroup>
          <p class="result">选中值: {{ checkboxValues }}</p>
        </div>

        <div class="demo-block">
          <h3>Radio 单选框</h3>
          <FlRadioGroup v-model="radioValue" direction="horizontal">
            <FlRadio value="1" label="选项一" />
            <FlRadio value="2" label="选项二" />
            <FlRadio value="3" label="选项三" />
          </FlRadioGroup>
          <p class="result">选中值: {{ radioValue }}</p>
        </div>

        <div class="demo-block">
          <h3>Switch 开关</h3>
          <div class="form-group">
            <FlSwitch v-model="switchValue" />
            <FlSwitch v-model="switchValue2" size="sm" active-text="开" inactive-text="关" />
            <FlSwitch v-model="switchValue3" size="lg" />
          </div>
        </div>

        <div class="demo-block">
          <h3>Select 选择器</h3>
          <div class="form-group">
            <FlSelect
              v-model="selectValue"
              :options="selectOptions"
              placeholder="请选择"
              clearable
            />
          </div>
          <p class="result">选中值: {{ selectValue }}</p>
        </div>
      </section>

      <!-- Layouts -->
      <section id="layouts" class="docs-section">
        <h2>布局组件</h2>
        <p class="section-desc">Card、Divider、Spacer 等布局相关组件</p>

        <p class="section-desc">Container、Header、Aside、Main、Footer、Row/Col 等布局组件</p>

        <div class="demo-block">
          <h3>经典布局</h3>
          <div class="layout-demo-wrapper" style="height: 300px;">
            <FlContainer direction="vertical">
              <FlHeader height="50px">
                <div class="layout-placeholder">Header 头部</div>
              </FlHeader>
              <FlContainer>
                <FlAside width="150px">
                  <div class="layout-placeholder">Aside 侧边栏</div>
                </FlAside>
                <FlMain>
                  <div class="layout-placeholder">Main 主内容区</div>
                </FlMain>
              </FlContainer>
              <FlFooter height="40px">
                <div class="layout-placeholder">Footer 底部</div>
              </FlFooter>
            </FlContainer>
          </div>
        </div>

        <div class="demo-block">
          <h3>侧边布局</h3>
          <div class="layout-demo-wrapper" style="height: 200px;">
            <FlContainer>
              <FlAside width="120px">
                <div class="layout-placeholder">侧边栏</div>
              </FlAside>
              <FlContainer direction="vertical">
                <FlHeader height="40px">
                  <div class="layout-placeholder">Header</div>
                </FlHeader>
                <FlMain>
                  <div class="layout-placeholder">内容区</div>
                </FlMain>
              </FlContainer>
            </FlContainer>
          </div>
        </div>

        <div class="demo-block">
          <h3>栅格系统 (24列)</h3>
          <FlRow :gutter="12">
            <FlCol :span="24"><div class="fl-col-demo">col-24</div></FlCol>
          </FlRow>
          <FlRow :gutter="12">
            <FlCol :span="12"><div class="fl-col-demo">col-12</div></FlCol>
            <FlCol :span="12"><div class="fl-col-demo">col-12</div></FlCol>
          </FlRow>
          <FlRow :gutter="12">
            <FlCol :span="8"><div class="fl-col-demo">col-8</div></FlCol>
            <FlCol :span="8"><div class="fl-col-demo">col-8</div></FlCol>
            <FlCol :span="8"><div class="fl-col-demo">col-8</div></FlCol>
          </FlRow>
          <FlRow :gutter="12">
            <FlCol :span="6"><div class="fl-col-demo">col-6</div></FlCol>
            <FlCol :span="6"><div class="fl-col-demo">col-6</div></FlCol>
            <FlCol :span="6"><div class="fl-col-demo">col-6</div></FlCol>
            <FlCol :span="6"><div class="fl-col-demo">col-6</div></FlCol>
          </FlRow>
        </div>

        <div class="demo-block">
          <h3>栅格偏移</h3>
          <FlRow :gutter="12">
            <FlCol :span="6"><div class="fl-col-demo">col-6</div></FlCol>
            <FlCol :span="6" :offset="6"><div class="fl-col-demo">col-6 offset-6</div></FlCol>
          </FlRow>
        </div>

        <div class="demo-block">
          <h3>对齐方式</h3>
          <FlRow :gutter="12" justify="center">
            <FlCol :span="6"><div class="fl-col-demo">居中对齐</div></FlCol>
            <FlCol :span="6"><div class="fl-col-demo">居中对齐</div></FlCol>
          </FlRow>
          <FlRow :gutter="12" justify="end">
            <FlCol :span="6"><div class="fl-col-demo">右对齐</div></FlCol>
            <FlCol :span="6"><div class="fl-col-demo">右对齐</div></FlCol>
          </FlRow>
          <FlRow :gutter="12" justify="space-between">
            <FlCol :span="6"><div class="fl-col-demo">space-between</div></FlCol>
            <FlCol :span="6"><div class="fl-col-demo">space-between</div></FlCol>
          </FlRow>
        </div>
        <FlCard>
            <p>这是卡片的内容区域</p>
            <template #footer>
              <FlButton type="ghost" size="sm">取消</FlButton>
              <FlButton type="primary" size="sm">确认</FlButton>
            </template>
          </FlCard>

        <div class="demo-block">
          <h3>Divider 分割线</h3>
          <p>上方内容</p>
          <FlDivider>分割线</FlDivider>
          <p>下方内容</p>
        </div>
      </section>

      <!-- Feedback -->
      <section id="feedback" class="docs-section">
        <h2>反馈组件</h2>
        <p class="section-desc">Message、Notification、Modal、Tooltip、Progress、Spinner 等反馈组件</p>
        

        <div class="demo-block">
          <h3>Message 消息提示（居上中）</h3>
          <div class="btn-group">
            <FlButton type="primary" @click="showMessageInfo">Info 消息</FlButton>
            <FlButton type="success" @click="showMessageSuccess">Success 消息</FlButton>
            <FlButton type="warning" @click="showMessageWarning">Warning 消息</FlButton>
            <FlButton type="danger" @click="showMessageDanger">Danger 消息</FlButton>
          </div>
        </div>

        <div class="demo-block">
          <h3>Notification 消息通知（居右上）</h3>
          <div class="btn-group">
            <FlButton type="primary" @click="showNotificationInfo">Info 通知</FlButton>
            <FlButton type="success" @click="showNotificationSuccess">Success 通知</FlButton>
            <FlButton type="warning" @click="showNotificationWarning">Warning 通知</FlButton>
            <FlButton type="danger" @click="showNotificationDanger">Danger 通知</FlButton>
          </div>
        </div>

        <div class="demo-block">
          <h3>Modal 弹窗</h3>
          <FlButton type="primary" @click="showModal = true">打开弹窗</FlButton>
          <FlModal v-model="showModal" title="弹窗标题">
            <p>这是弹窗的内容区域</p>
            <template #footer>
              <FlButton type="ghost" @click="showModal = false">取消</FlButton>
              <FlButton type="primary" @click="showModal = false">确认</FlButton>
            </template>
          </FlModal>
        </div>

        <div class="demo-block">
          <h3>Progress 进度条</h3>
          <FlProgress :percentage="30" />
          <FlSpacer size="sm" />
          <FlProgress :percentage="70" status="success" />
          <FlSpacer size="sm" />
          <div style="display: flex; gap: 24px;">
            <FlProgress type="circle" :percentage="75" :width="80" />
            <FlProgress type="circle" :percentage="100" :width="80" status="success" />
          </div>
        </div>

        <div class="demo-block">
          <h3>Spinner 加载</h3>
          <div style="display: flex; gap: 16px; align-items: center;">
            <FlSpinner size="xs" />
            <FlSpinner size="sm" />
            <FlSpinner size="md" />
            <FlSpinner size="lg" />
            <FlSpinner color="var(--fl-success-500)" />
          </div>
        </div>
      </section>

      <!-- Navigation -->
      <section id="navigation" class="docs-section">
        <h2>导航组件</h2>
        <p class="section-desc">Tabs、Breadcrumb 等导航组件</p>
        
        <div class="demo-block">
          <h3>Tabs 标签页</h3>
          <FlTabs v-model="activeTab">
            <FlTabPane name="tab1" label="标签一">
              <p>标签一的内容</p>
            </FlTabPane>
            <FlTabPane name="tab2" label="标签二">
              <p>标签二的内容</p>
            </FlTabPane>
            <FlTabPane name="tab3" label="标签三">
              <p>标签三的内容</p>
            </FlTabPane>
          </FlTabs>
        </div>

        <div class="demo-block">
          <h3>Breadcrumb 面包屑</h3>
          <FlBreadcrumb>
            <FlBreadcrumbItem>首页</FlBreadcrumbItem>
            <FlBreadcrumbItem>组件</FlBreadcrumbItem>
            <FlBreadcrumbItem>导航</FlBreadcrumbItem>
          </FlBreadcrumb>
        </div>
      </section>

      <!-- Table -->
      <section id="table" class="docs-section">
        <h2>Table 表格</h2>
        <p class="section-desc">数据表格组件，支持排序、斑马纹等特性</p>
        
        <div class="demo-block">
          <h3>基础表格</h3>
          <FlTable
            :columns="tableColumns"
            :data="tableData"
            striped
            hoverable
          />
        </div>

        <div class="demo-block">
          <h3>带边框表格</h3>
          <FlTable
            :columns="tableColumns"
            :data="tableData"
            bordered
          />
        </div>
      </section>

      <!-- Form -->
      <section id="form" class="docs-section">
        <h2>Form 表单</h2>
        <p class="section-desc">表单容器组件，支持表单验证</p>
        
        <div class="demo-block">
          <h3>基础表单</h3>
          <FlForm :model="formData" label-width="80px">
            <FlFormItem label="用户名" prop="username" required>
              <FlInput v-model="formData.username" placeholder="请输入用户名" />
            </FlFormItem>
            <FlFormItem label="邮箱" prop="email">
              <FlInput v-model="formData.email" placeholder="请输入邮箱" />
            </FlFormItem>
            <FlFormItem label="性别" prop="gender">
              <FlRadioGroup v-model="formData.gender">
                <FlRadio value="male" label="男" />
                <FlRadio value="female" label="女" />
              </FlRadioGroup>
            </FlFormItem>
            <FlFormItem label="爱好" prop="hobbies">
              <FlCheckboxGroup v-model="formData.hobbies">
                <FlCheckbox value="reading" label="阅读" />
                <FlCheckbox value="music" label="音乐" />
                <FlCheckbox value="sports" label="运动" />
              </FlCheckboxGroup>
            </FlFormItem>
            <FlFormItem>
              <FlButton type="primary">提交</FlButton>
              <FlButton type="ghost">取消</FlButton>
            </FlFormItem>
          </FlForm>
        </div>
      </section>

      <!-- Pagination -->
      <section id="pagination" class="docs-section">
        <h2>Pagination 分页</h2>
        <p class="section-desc">分页组件，支持页码切换、页大小调整</p>
        
        <div class="demo-block">
          <h3>基础分页</h3>
          <FlPagination
            :total="100"
            :page-size="10"
            :current-page="paginationPage"
            @update:current-page="paginationPage = $event"
          />
        </div>

        <div class="demo-block">
          <h3>完整功能</h3>
          <FlPagination
            :total="500"
            :page-size="paginationSize"
            :current-page="paginationPage"
            show-total
            show-sizes
            background
            @update:page-size="paginationSize = $event"
            @update:current-page="paginationPage = $event"
          />
        </div>
      </section>

      <!-- Calendar -->
      <section id="calendar" class="docs-section">
        <h2>Calendar 日历</h2>
        <p class="section-desc">日历组件，支持日期选择和自定义样式</p>
        
        <div class="demo-block">
          <h3>基础日历</h3>
          <FlCalendar :model-value="calendarDate" @change="handleCalendarChange" />
        </div>
      </section>

      <!-- DatePicker -->
      <section id="datepicker" class="docs-section">
        <h2>日期时间选择</h2>
        <p class="section-desc">DatePicker、DateRangePicker、TimePicker 组件</p>
        
        <div class="demo-block">
          <h3>DatePicker 日期选择</h3>
          <div style="display: flex; gap: 16px; align-items: center;">
            <FlDatePicker
              v-model="dateValue"
              placeholder="选择日期"
            />
            <FlDatePicker
              v-model="datetimeValue"
              type="datetime"
              placeholder="选择日期时间"
            />
          </div>
          <p class="result">选中日期: {{ dateValue }}</p>
        </div>

        <div class="demo-block">
          <h3>DateRangePicker 日期范围</h3>
          <FlDateRangePicker
            v-model="dateRangeValue"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
          <p class="result">选中范围: {{ dateRangeValue }}</p>
        </div>

        <div class="demo-block">
          <h3>TimePicker 时间选择</h3>
          <FlTimePicker
            v-model="timeValue"
            placeholder="选择时间"
          />
          <p class="result">选中时间: {{ timeValue }}</p>
        </div>
      </section>

      <!-- Loading -->
      <section id="loading" class="docs-section">
        <h2>Loading 加载</h2>
        <p class="section-desc">加载遮罩组件，支持全屏和局部加载</p>
        
        <div class="demo-block">
          <h3>局部加载</h3>
          <div style="position: relative; height: 100px; background: var(--fl-gray-50); border-radius: var(--fl-radius-md);">
            <FlLoading :visible="loadingVisible" text="加载中..." />
          </div>
          <FlSpacer size="sm" />
          <FlButton type="primary" size="sm" @click="loadingVisible = !loadingVisible">
            切换加载状态
          </FlButton>
        </div>
      </section>

      <!-- Menu -->
      <section id="menu" class="docs-section">
        <h2>Menu 菜单</h2>
        <p class="section-desc">菜单组件，支持水平/垂直布局</p>
        
        <div class="demo-block">
          <h3>水平菜单</h3>
          <FlMenu :items="menuItems" :active="menuActive" @select="handleMenuSelect" />
        </div>

        <div class="demo-block">
          <h3>垂直菜单</h3>
          <FlMenu :items="menuItems" mode="vertical" :active="menuActive" @select="handleMenuSelect" />
        </div>
      </section>

      <!-- Dropdown -->
      <section id="dropdown" class="docs-section">
        <h2>Dropdown 下拉菜单</h2>
        <p class="section-desc">下拉菜单组件，支持多种触发方式</p>
        
        <div class="demo-block">
          <h3>基础下拉</h3>
          <FlDropdown :items="dropdownItems" @command="handleDropdownCommand">
            <FlButton type="primary">
              下拉菜单
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 8px;">
                <path d="M6 9l6 6 6-6" stroke-linecap="round"/>
              </svg>
            </FlButton>
          </FlDropdown>
        </div>
      </section>

      <!-- Others -->
      <section id="others" class="docs-section">
        <h2>其他组件</h2>
        <p class="section-desc">Tag、Avatar、Skeleton、Empty 等辅助组件</p>
        
        <div class="demo-block">
          <h3>Tag 标签</h3>
          <div class="tag-group">
            <FlTag>默认</FlTag>
            <FlTag type="primary">Primary</FlTag>
            <FlTag type="success">Success</FlTag>
            <FlTag type="warning">Warning</FlTag>
            <FlTag type="danger">Danger</FlTag>
            <FlTag type="primary" effect="dark">深色</FlTag>
            <FlTag round>圆角</FlTag>
          </div>
        </div>

        <div class="demo-block">
          <h3>Avatar 头像</h3>
          <div style="display: flex; gap: 12px; align-items: center;">
            <FlAvatar size="xs">A</FlAvatar>
            <FlAvatar size="sm">B</FlAvatar>
            <FlAvatar size="md">C</FlAvatar>
            <FlAvatar size="lg">D</FlAvatar>
            <FlAvatar size="xl">E</FlAvatar>
            <FlAvatar shape="square">方</FlAvatar>
          </div>
        </div>

        <div class="demo-block">
          <h3>Skeleton 骨架屏</h3>
          <FlSkeleton :loading="skeletonLoading" :rows="3" avatar animated />
          <FlButton type="ghost" size="sm" @click="skeletonLoading = !skeletonLoading">
            切换骨架屏
          </FlButton>
        </div>

        <div class="demo-block">
          <h3>Empty 空状态</h3>
          <FlEmpty description="暂无数据">
            <template #footer>
              <FlButton type="primary" size="sm">刷新</FlButton>
            </template>
          </FlEmpty>
        </div>
      </section>
    </main>

    <footer class="docs-footer">
      <p>Fluent Lite UI © 2024 - 轻量级 Vue 3 组件库</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Message, Notification } from '../../src'

// Message 消息提示
const showMessageInfo = () => Message.info('这是一条信息提示')
const showMessageSuccess = () => Message.success('操作成功！')
const showMessageWarning = () => Message.warning('请注意！这是一条警告')
const showMessageDanger = () => Message.danger('操作失败，请重试')

// Notification 消息通知
const showNotificationInfo = () => Notification.info('系统通知', '您有一条新的系统消息')
const showNotificationSuccess = () => Notification.success('提交成功', '您的数据已成功提交到服务器')
const showNotificationWarning = () => Notification.warning('存储空间不足', '您的存储空间即将耗尽，请及时清理')
const showNotificationDanger = () => Notification.danger('系统错误', '服务器响应异常，请联系管理员')

// 输入框值
const inputValue = ref('')
const passwordValue = ref('')

// 复选框
const checkboxValues = ref(['apple'])

// 单选框
const radioValue = ref('1')

// 开关
const switchValue = ref(true)
const switchValue2 = ref(false)
const switchValue3 = ref(true)

// 选择器
const selectValue = ref('')
const selectOptions = [
  { value: '1', label: '选项一' },
  { value: '2', label: '选项二' },
  { value: '3', label: '选项三' }
]

// 弹窗
const showModal = ref(false)

// 标签页
const activeTab = ref('tab1')

// 骨架屏
const skeletonLoading = ref(true)

// 表格
const tableColumns = [
  { key: 'name', title: '姓名' },
  { key: 'age', title: '年龄' },
  { key: 'address', title: '地址' }
]
const tableData = [
  { id: 1, name: '张三', age: 28, address: '北京市朝阳区' },
  { id: 2, name: '李四', age: 32, address: '上海市浦东新区' },
  { id: 3, name: '王五', age: 24, address: '广州市天河区' }
]

// 表单
const formData = ref({
  username: '',
  email: '',
  gender: '',
  hobbies: []
})

// 分页
const paginationPage = ref(1)
const paginationSize = ref(10)

// 日历
const calendarDate = ref(new Date())
const handleCalendarChange = (date: Date) => {
  calendarDate.value = date
}

// 日期时间
const dateValue = ref('')
const datetimeValue = ref('')
const dateRangeValue = ref(null)
const timeValue = ref('')

// 加载
const loadingVisible = ref(false)

// 菜单
const menuActive = ref('home')
const menuItems = [
  { id: 'home', title: '首页', path: '/' },
  { id: 'components', title: '组件', path: '/components', children: [
    { id: 'button', title: 'Button 按钮', path: '/button' },
    { id: 'input', title: 'Input 输入框', path: '/input' }
  ]},
  { id: 'docs', title: '文档', path: '/docs' }
]
const handleMenuSelect = (index: string | number) => {
  menuActive.value = index as string
}

// 下拉菜单
const dropdownItems = [
  { value: 'edit', label: '编辑' },
  { value: 'copy', label: '复制' },
  { value: 'delete', label: '删除', divided: true }
]
const handleDropdownCommand = (command: string | number) => {
  console.log('Dropdown command:', command)
}

// 主题切换
const setTheme = (theme: string) => {
  const existingLinks = document.querySelectorAll('link[data-theme]')
  existingLinks.forEach(link => link.remove())
  
  if (theme !== 'default') {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = `/src/styles/themes/_${theme}.scss`
    link.setAttribute('data-theme', theme)
    document.head.appendChild(link)
  }
}
</script>

<style>
.docs-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 40px 20px;
}

.docs-header {
  text-align: center;
  margin-bottom: 40px;
}

.docs-header h1 {
  font-size: 36px;
  color: var(--fl-gray-900);
  margin-bottom: 8px;
}

.docs-header .subtitle {
  font-size: 18px;
  color: var(--fl-gray-500);
  margin-bottom: 20px;
}

.theme-selector {
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
}

.docs-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-bottom: 40px;
  padding: 16px;
  background: var(--fl-gray-50);
  border-radius: var(--fl-radius-md);
}

.docs-nav a {
  color: var(--fl-gray-600);
  font-size: 14px;
  transition: color 0.2s;
}

.docs-nav a:hover {
  color: var(--fl-primary-500);
}

.docs-main {
  background: #fff;
  padding: 40px;
  border-radius: var(--fl-radius-md);
  box-shadow: var(--fl-shadow-sm);
}

.docs-section {
  margin-bottom: 48px;
}

.docs-section h2 {
  font-size: 24px;
  color: var(--fl-gray-900);
  margin-bottom: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--fl-gray-100);
}

.section-desc {
  color: var(--fl-gray-500);
  margin-bottom: 24px;
}

.demo-block {
  margin-bottom: 24px;
}

.demo-block h3 {
  font-size: 16px;
  color: var(--fl-gray-700);
  margin-bottom: 12px;
}

.btn-group {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 300px;
}

.badge-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.form-group {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
}

.result {
  margin-top: 8px;
  color: var(--fl-gray-500);
  font-size: 12px;
}

.tag-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.docs-footer {
  text-align: center;
  padding: 40px 0;
  color: var(--fl-gray-400);
}

.layout-demo-wrapper {
  border: 1px solid var(--fl-gray-200);
  border-radius: var(--fl-radius-md);
  overflow: hidden;
  background: #f8fafc;
}

.layout-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--fl-gray-500);
  font-size: 13px;
  font-weight: 500;
}
</style>