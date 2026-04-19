<template>
  <div :class="tableClass">
    <div v-if="loading" class="fl-table__loading">
      <FlSpinner />
      <span>{{ loadingText }}</span>
    </div>
    <div class="fl-table__wrapper" :style="wrapperStyle">
      <table class="fl-table__inner">
        <thead v-if="showHeader" class="fl-table__header">
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              :class="getHeaderClass(column)"
              :style="getHeaderStyle(column)"
            >
              <span class="fl-table__header-cell">
                {{ column.title || column.key }}
                <span v-if="column.sortable" class="fl-table__sort-icon" @click="handleSort(column)">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 5v14M5 12l7-7 7 7" stroke-linecap="round"/>
                  </svg>
                </span>
              </span>
            </th>
          </tr>
        </thead>
        <tbody class="fl-table__body">
          <tr
            v-for="(row, index) in data"
            :key="getRowKey(row, index)"
            :class="getRowClass(row, index)"
            @click="handleRowClick(row, index)"
            @dblclick="handleRowDblClick(row, index)"
          >
            <td
              v-for="column in columns"
              :key="column.key"
              :class="getCellClass(column)"
              :style="getCellStyle(column)"
            >
              <template v-if="column.render">
                <component :is="column.render(row, column, index)" />
              </template>
              <template v-else>
                <span v-if="column.ellipsis" class="fl-table__cell-ellipsis">
                  {{ row[column.key] }}
                </span>
                <span v-else>{{ row[column.key] }}</span>
              </template>
            </td>
          </tr>
          <tr v-if="data.length === 0 && !loading">
            <td :colspan="columns.length" class="fl-table__empty">
              <span>{{ emptyText }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TableProps, TableColumn, TableRow } from '../../types'
import { classNames, addUnit } from '../../utils'
import FlSpinner from '../Spinner/Spinner.vue'

const props = withDefaults(defineProps<TableProps>(), {
  columns: () => [],
  data: () => [],
  rowKey: 'id',
  bordered: false,
  striped: false,
  hoverable: true,
  size: 'md',
  loading: false,
  emptyText: '暂无数据',
  showHeader: true,
  fixedHeader: false
})

const emit = defineEmits<{
  rowClick: [row: TableRow, index: number]
  rowDblClick: [row: TableRow, index: number]
  sort: [column: TableColumn, order: 'asc' | 'desc' | null]
}>()

const loadingText = '加载中...'

const tableClass = computed(() => {
  return classNames(
    'fl-table',
    `fl-table--${props.size}`,
    props.bordered && 'fl-table--bordered',
    props.striped && 'fl-table--striped',
    props.hoverable && 'fl-table--hoverable',
    props.loading && 'fl-table--loading'
  )
})

const wrapperStyle = computed(() => {
  if (props.maxHeight || props.fixedHeader) {
    return { maxHeight: addUnit(props.maxHeight) || 'auto', overflow: 'auto' }
  }
  return {}
})

const getRowKey = (row: TableRow, index: number) => {
  if (typeof props.rowKey === 'function') {
    return props.rowKey(row)
  }
  return row[props.rowKey as string] ?? index
}

const getHeaderClass = (column: TableColumn) => {
  return classNames(
    'fl-table__header-item',
    column.fixed && `fl-table__header-item--fixed-${column.fixed}`,
    column.sortable && 'fl-table__header-item--sortable'
  )
}

const getHeaderStyle = (column: TableColumn) => {
  const style: Record<string, string> = {}
  if (column.width) style.width = addUnit(column.width) || ''
  if (column.minWidth) style.minWidth = addUnit(column.minWidth) || ''
  if (column.align) style.textAlign = column.align
  return style
}

const getCellClass = (column: TableColumn) => {
  return classNames(
    'fl-table__cell',
    column.fixed && `fl-table__cell--fixed-${column.fixed}`,
    column.ellipsis && 'fl-table__cell--ellipsis'
  )
}

const getCellStyle = (column: TableColumn) => {
  const style: Record<string, string> = {}
  if (column.width) style.width = addUnit(column.width) || ''
  if (column.minWidth) style.minWidth = addUnit(column.minWidth) || ''
  if (column.align) style.textAlign = column.align
  return style
}

const getRowClass = (row: TableRow, index: number) => {
  if (typeof props.rowClassName === 'function') {
    return props.rowClassName(row, index)
  }
  return props.rowClassName || ''
}

const handleRowClick = (row: TableRow, index: number) => {
  emit('rowClick', row, index)
}

const handleRowDblClick = (row: TableRow, index: number) => {
  emit('rowDblClick', row, index)
}

const handleSort = (column: TableColumn) => {
  if (column.sortable) {
    emit('sort', column, 'asc')
  }
}
</script>