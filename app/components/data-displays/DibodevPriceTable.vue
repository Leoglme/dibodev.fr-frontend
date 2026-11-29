<template>
  <div class="hidden overflow-hidden rounded-2xl border border-gray-300 bg-white md:block">
    <table class="w-full border-collapse text-left">
      <thead>
        <tr class="border-b border-gray-300">
          <th scope="col" class="text-muted w-[24%] px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
            {{ props.nameColumnLabel }}
          </th>
          <th scope="col" class="text-muted px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
            {{ props.coverageColumnLabel }}
          </th>
          <th scope="col" class="text-muted w-[28%] px-6 py-4 text-xs font-medium tracking-[0.08em] uppercase">
            {{ props.priceColumnLabel }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in props.rows" :key="row.name" class="border-b border-gray-300 last:border-b-0">
          <th scope="row" class="px-6 py-4 align-top text-[15px] font-medium text-gray-100">{{ row.name }}</th>
          <td class="px-6 py-4 align-top">
            <span class="block text-sm leading-6 text-gray-200">{{ row.coverage }}</span>
            <NuxtLink
              v-if="row.link"
              :to="row.link.to"
              class="text-primary hover:text-primary-dark mt-1 inline-block text-sm leading-6 font-medium transition-colors"
            >
              {{ row.link.label }}
            </NuxtLink>
          </td>
          <td class="px-6 py-4 align-top">
            <span class="block text-[15px] font-medium text-gray-100 tabular-nums">{{ row.price }}</span>
            <span class="text-muted block text-sm leading-6">{{ row.priceCondition }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <ul class="grid gap-3 md:hidden">
    <li
      v-for="row in props.rows"
      :key="`card-${row.name}`"
      class="grid gap-1.5 rounded-2xl border border-gray-300 bg-white p-5"
    >
      <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <span class="text-base font-medium text-gray-100">{{ row.name }}</span>
        <span class="text-[15px] font-medium text-gray-100 tabular-nums">{{ row.price }}</span>
      </div>
      <p class="text-sm leading-6 text-gray-200">{{ row.coverage }}</p>
      <p class="text-muted text-sm leading-6">{{ row.priceCondition }}</p>
      <NuxtLink
        v-if="row.link"
        :to="row.link.to"
        class="text-primary hover:text-primary-dark tap-area w-fit text-sm leading-6 font-medium transition-colors"
      >
        {{ row.link.label }}
      </NuxtLink>
    </li>
  </ul>
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import type { DibodevPriceTableProps, DibodevPriceTableRow } from '~/core/types/DibodevPriceTable'

/** A list of prices: a three-column table on wide screens, one card per price on a phone, with an optional link per row. */
const props: DibodevPriceTableProps = defineProps({
  nameColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  coverageColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  priceColumnLabel: {
    type: String as PropType<string>,
    required: true,
  },
  rows: {
    type: Array as PropType<DibodevPriceTableRow[]>,
    required: true,
  },
})
</script>
