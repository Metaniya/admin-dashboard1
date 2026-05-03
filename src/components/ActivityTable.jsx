const activity = [
  { id: "#3821", user: "Sarah K.", action: "Purchase", amount: "+$240", status: "completed", time: "2m ago" },
  { id: "#3820", user: "James M.", action: "Refund", amount: "-$89", status: "pending", time: "14m ago" },
  { id: "#3819", user: "Lucia R.", action: "Purchase", amount: "+$520", status: "completed", time: "1h ago" },
  { id: "#3818", user: "Ahmed B.", action: "Upgrade", amount: "+$149", status: "completed", time: "2h ago" },
  { id: "#3817", user: "Yuna C.", action: "Purchase", amount: "+$340", status: "failed", time: "3h ago" },
]

const statusStyles = {
  completed: "bg-emerald-500/10 text-emerald-400",
  pending: "bg-amber-500/10 text-amber-400",
  failed: "bg-red-500/10 text-red-400",
}

export default function ActivityTable() {
  return (
    <div className="bg-[#111827] border border-white/[0.07] rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-slate-200">Recent Activity</p>
        <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          View all →
        </button>
      </div>

      <table className="w-full">
        <thead>
          <tr>
            {["ID", "Customer", "Action", "Amount", "Status", "Time"].map((h) => (
              <th
                key={h}
                className="text-left text-xs text-slate-500 font-semibold pb-3 px-2 tracking-wide"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {activity.map((row) => (
            <tr
              key={row.id}
              className="border-t border-white/[0.04] hover:bg-white/[0.02] transition-colors"
            >
              <td className="py-3 px-2 text-xs text-indigo-400 font-semibold">{row.id}</td>
              <td className="py-3 px-2 text-xs text-slate-200">{row.user}</td>
              <td className="py-3 px-2 text-xs text-slate-400">{row.action}</td>
              <td className={`py-3 px-2 text-xs font-semibold ${row.amount.startsWith("+") ? "text-emerald-400" : "text-red-400"}`}>
                {row.amount}
              </td>
              <td className="py-3 px-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusStyles[row.status]}`}>
                  {row.status}
                </span>
              </td>
              <td className="py-3 px-2 text-xs text-slate-500">{row.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}