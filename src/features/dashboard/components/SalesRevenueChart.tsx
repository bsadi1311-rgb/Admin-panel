import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { MOCK_SALES_REVENUE } from '../mock'
import type { SalesPoint } from '../types'

interface ChartTooltipProps {
  active?: boolean
  payload?: { payload: SalesPoint }[]
  label?: string
}

/** Кастомный tooltip: «864 Orders / May» (ТЗ §7.4). */
function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null
  const orders = payload[0]?.payload?.orders
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-sm shadow-md">
      <span className="font-semibold">{orders} Orders</span>
      <span className="text-muted-foreground"> / {label}</span>
    </div>
  )
}

/** График выручки по месяцам (ТЗ §7.4). Данные — моки до /Dashboard/sales-revenue. */
export default function SalesRevenueChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="mb-4 text-lg font-semibold">Sales Revenue</h2>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={MOCK_SALES_REVENUE}
            margin={{ top: 8, right: 8, bottom: 0, left: -16 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border)"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              stroke="var(--muted-foreground)"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              fontSize={12}
              stroke="var(--muted-foreground)"
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: 'var(--border)' }}
            />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="var(--primary)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
