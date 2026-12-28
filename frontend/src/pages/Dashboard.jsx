import DashboardLayout from '../Components/layout/DashboardLayout'
import SummaryCards from '../Components/Dashboard/SummaryCards'
import ExpenseChart from '../Components/Dashboard/ExpenseChart'
import RecentTransaction from '../Components/Dashboard/RecentTransaction'
import AIPreview from '../Components/Dashboard/AIPreview'
import TrendSection from '../Components/Dashboard/TrendSection'

function Dashboard() {
  return (
    <DashboardLayout title="Dashboard">
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <ExpenseChart />
        <RecentTransaction />
        <AIPreview />
      </div>
      <TrendSection />
    </DashboardLayout>
  )
}

export default Dashboard
