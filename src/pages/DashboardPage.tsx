import { useTranslation } from 'react-i18next'
import StatCards from '@/features/dashboard/components/StatCards'
import SalesRevenueChart from '@/features/dashboard/components/SalesRevenueChart'
import TopSellingProducts from '@/features/dashboard/components/TopSellingProducts'
import RecentTransactions from '@/features/dashboard/components/RecentTransactions'
import TopProductsByUnits from '@/features/dashboard/components/TopProductsByUnits'

export default function DashboardPage() {
  const { t } = useTranslation()
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t('nav.dashboard')}</h1>

      <StatCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesRevenueChart />
        </div>
        <TopSellingProducts />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentTransactions />
        <TopProductsByUnits />
      </div>
    </div>
  )
}
