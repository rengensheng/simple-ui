<template>
  <div :class="paginationClass">
    <span v-if="showTotal" class="fl-pagination__total">
      共 {{ total }} 条
    </span>
    <select
      v-if="showSizes"
      class="fl-pagination__sizes"
      :value="pageSize"
      @change="handleSizeChange"
    >
      <option v-for="size in pageSizes" :key="size" :value="size">
        {{ size }} 条/页
      </option>
    </select>
    <button
      class="fl-pagination__btn fl-pagination__prev"
      :disabled="currentPage <= 1 || disabled"
      @click="handlePrev"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M15 18l-6-6 6-6" stroke-linecap="round"/>
      </svg>
    </button>
    <ul class="fl-pagination__pager">
      <li
        v-for="page in pagerList"
        :key="page"
        :class="['fl-pagination__page', {
          'fl-pagination__page--active': page === currentPage,
          'fl-pagination__page--disabled': disabled,
          'fl-pagination__page--more': page === 'prev' || page === 'next'
        }]"
        @click="handlePageClick(page)"
      >
        <template v-if="page === 'prev'">...</template>
        <template v-else-if="page === 'next'">...</template>
        <template v-else>{{ page }}</template>
      </li>
    </ul>
    <button
      class="fl-pagination__btn fl-pagination__next"
      :disabled="currentPage >= pageCount || disabled"
      @click="handleNext"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18l6-6-6-6" stroke-linecap="round"/>
      </svg>
    </button>
    <span v-if="showJump" class="fl-pagination__jump">
      前往
      <input
        class="fl-pagination__jump-input"
        :value="currentPage"
        :disabled="disabled"
        @keydown.enter="handleJump"
      />
      页
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PaginationProps } from '../../types'
import { classNames } from '../../utils'

const props = withDefaults(defineProps<PaginationProps>(), {
  total: 0,
  pageSize: 10,
  currentPage: 1,
  pageSizes: () => [10, 20, 30, 50, 100],
  pagerCount: 7,
  size: 'md',
  background: false,
  disabled: false,
  showTotal: false,
  showSizes: false,
  showJump: false
})

const emit = defineEmits<{
  'update:currentPage': [page: number]
  'update:pageSize': [size: number]
  change: [page: number, size: number]
  prev: [page: number]
  next: [page: number]
}>()

const pageCount = computed(() => {
  return Math.ceil(props.total / props.pageSize)
})

const paginationClass = computed(() => {
  return classNames(
    'fl-pagination',
    `fl-pagination--${props.size}`,
    props.background && 'fl-pagination--background',
    props.disabled && 'fl-pagination--disabled'
  )
})

const pagerList = computed(() => {
  const pages: (number | string)[] = []
  const halfPagerCount = Math.floor(props.pagerCount / 2)
  
  if (pageCount.value <= props.pagerCount) {
    for (let i = 1; i <= pageCount.value; i++) {
      pages.push(i)
    }
  } else if (props.currentPage <= halfPagerCount + 1) {
    for (let i = 1; i <= props.pagerCount - 2; i++) {
      pages.push(i)
    }
    pages.push('next')
    pages.push(pageCount.value)
  } else if (props.currentPage >= pageCount.value - halfPagerCount) {
    pages.push(1)
    pages.push('prev')
    for (let i = pageCount.value - props.pagerCount + 3; i <= pageCount.value; i++) {
      pages.push(i)
    }
  } else {
    pages.push(1)
    pages.push('prev')
    for (let i = props.currentPage - halfPagerCount + 1; i <= props.currentPage + halfPagerCount - 1; i++) {
      pages.push(i)
    }
    pages.push('next')
    pages.push(pageCount.value)
  }
  
  return pages
})

const handlePrev = () => {
  if (props.currentPage > 1) {
    const newPage = props.currentPage - 1
    emit('update:currentPage', newPage)
    emit('prev', newPage)
    emit('change', newPage, props.pageSize)
  }
}

const handleNext = () => {
  if (props.currentPage < pageCount.value) {
    const newPage = props.currentPage + 1
    emit('update:currentPage', newPage)
    emit('next', newPage)
    emit('change', newPage, props.pageSize)
  }
}

const handlePageClick = (page: number | string) => {
  if (typeof page === 'number' && page !== props.currentPage && !props.disabled) {
    emit('update:currentPage', page)
    emit('change', page, props.pageSize)
  }
}

const handleSizeChange = (event: Event) => {
  const newSize = Number((event.target as HTMLSelectElement).value)
  emit('update:pageSize', newSize)
  emit('change', props.currentPage, newSize)
}

const handleJump = (event: Event) => {
  const input = event.target as HTMLInputElement
  const page = Number(input.value)
  if (page >= 1 && page <= pageCount.value && page !== props.currentPage) {
    emit('update:currentPage', page)
    emit('change', page, props.pageSize)
  }
}
</script>