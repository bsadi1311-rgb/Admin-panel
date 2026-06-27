import { PieChart, Wallet, TrendingUp } from 'lucide-react'
import StatCard from '@/components/common/StatCard'
import { MOCK_STATS } from '../mock'

/** 3 карточки статистики (ТЗ §7.4). Цвета фона — по Figma (плейсхолдеры). */
export default function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        title="Sales"
        value={MOCK_STATS.sales}
        icon={PieChart}
        iconClassName="bg-pink-100 text-pink-600"
      />
      <StatCard
        title="Cost"
        value={MOCK_STATS.cost}
        icon={Wallet}
        iconClassName="bg-orange-100 text-orange-600"
      />
      <StatCard
        title="Profit"
        value={MOCK_STATS.profit}
        icon={TrendingUp}
        iconClassName="bg-green-100 text-green-600"
      />
    </div>
  )
}
