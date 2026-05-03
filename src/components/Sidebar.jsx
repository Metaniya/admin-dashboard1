import { LayoutDashboard, BarChart2, Users, ShoppingCart, Package, Settings } from "lucide-react"
import { useState } from "react"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: BarChart2, label: "Analytics" },
  { icon: Users, label: "Customers" },
  { icon: ShoppingCart, label: "Orders" },
  { icon: Package, label: "Products" },
  { icon: Settings, label: "Settings" },
]

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard")

  return (
    <aside className="w-56 min-w-56 bg-[#0a1120] border-r border-white/5 flex flex-col p-4">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-sm">
          A
        </div>
        <div>
          <p className="text-sm font-bold text-slate-200">AdminPro</p>
          <p className="text-xs text-slate-500">Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActive(item.label)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
              ${active === item.label
                ? "bg-indigo-500/20 text-indigo-300 border-l-2 border-indigo-500"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
          >
            <item.icon size={16} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="border-t border-white/5 pt-4 mt-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-xs font-bold">
            MS
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-300">Metaniya</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  )
}