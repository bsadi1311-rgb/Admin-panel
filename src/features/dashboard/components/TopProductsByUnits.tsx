import DataTable, { type Column } from '@/components/common/DataTable'
import { MOCK_TOP_UNITS } from '../mock'
import type { TopUnitProduct } from '../types'

const columns: Column<TopUnitProduct>[] = [
  {
    key: 'name',
    header: 'Name',
    render: (p) => (
      <div className="flex items-center gap-3">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="size-9 shrink-0 rounded-lg object-cover"
        />
        <span className="font-medium">{p.name}</span>
      </div>
    ),
  },
  { key: 'price', header: 'Price', render: (p) => p.price },
  {
    key: 'units',
    header: 'Units',
    render: (p) => <span className="font-medium">{p.units}</span>,
  },
]

/** Топ товаров по проданным единицам (ТЗ §7.4). */
export default function TopProductsByUnits() {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Top Products by Units Sold</h2>
      <DataTable columns={columns} data={MOCK_TOP_UNITS} rowKey={(p) => p.id} />
    </div>
  )
}
