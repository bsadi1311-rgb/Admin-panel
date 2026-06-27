import DataTable, { type Column } from '@/components/common/DataTable'
import StatusBadge from '@/components/common/StatusBadge'
import { MOCK_TRANSACTIONS } from '../mock'
import type { RecentTransaction } from '../types'

const columns: Column<RecentTransaction>[] = [
  { key: 'name', header: 'Name', render: (t) => t.name },
  {
    key: 'date',
    header: 'Date',
    render: (t) => <span className="text-muted-foreground">{t.date}</span>,
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (t) => <span className="font-medium">{t.amount}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (t) => <StatusBadge status={t.status} />,
  },
]

/** Последние транзакции (ТЗ §7.4). */
export default function RecentTransactions() {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Recent Transactions</h2>
      <DataTable
        columns={columns}
        data={MOCK_TRANSACTIONS}
        rowKey={(t) => t.id}
      />
    </div>
  )
}
