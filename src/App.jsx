import Sidebar from "./components/Sidebar"
import HeroSection from "./components/HeroSection"
import StatCard from "./components/StatCard"
import RevenueChart from "./components/RevenueChart"
import ActivityTable from "./components/ActivityTable"

export default function App() {
  return (
    <div className="flex h-screen bg-[#080d18] text-white overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <HeroSection />
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Revenue" value="$48,295" change="12.5%" positive={true} icon="💰" />
          <StatCard label="Customers" value="3,842" change="8.1%" positive={true} icon="👥" />
          <StatCard label="Orders" value="1,205" change="3.4%" positive={false} icon="📦" />
          <StatCard label="Conversion" value="5.7%" change="1.2%" positive={true} icon="📈" />
        </div>
        <RevenueChart />
        <ActivityTable />
      </main>
    </div>
  )
}