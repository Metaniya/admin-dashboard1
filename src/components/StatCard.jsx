export default function StatCard({ label, value, change, positive, icon }) {
  return (
    <div className="bg-[#111827] border border-white/[0.07] rounded-xl p-5 hover:border-indigo-500/30 hover:-translate-y-1 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <span className="text-xl">{icon}</span>
      </div>
      <p className="text-2xl font-bold text-slate-100 mb-2">{value}</p>
      <div className="flex items-center gap-1">
        <span className={`text-xs font-semibold ${positive ? "text-emerald-400" : "text-red-400"}`}>
          {positive ? "↑" : "↓"} {change}
        </span>
        <span className="text-xs text-slate-500">vs last month</span>
      </div>
    </div>
  )
}