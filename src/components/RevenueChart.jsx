import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts"

const data = [
  { month: "Jan", revenue: 4200, orders: 34 },
  { month: "Feb", revenue: 5800, orders: 51 },
  { month: "Mar", revenue: 4900, orders: 42 },
  { month: "Apr", revenue: 7200, orders: 68 },
  { month: "May", revenue: 6400, orders: 55 },
  { month: "Jun", revenue: 8900, orders: 82 },
  { month: "Jul", revenue: 9400, orders: 90 },
  { month: "Aug", revenue: 8100, orders: 74 },
]

const tooltipStyle = {
  contentStyle: {
    background: "#1a2235",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    fontSize: "12px",
  },
  labelStyle: { color: "#94a3b8" },
}

export default function RevenueChart() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Line Chart */}
      <div className="bg-[#111827] border border-white/[0.07] rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-200 mb-4">Revenue Over Time</p>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#475569" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#475569" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip {...tooltipStyle} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366f1"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#6366f1" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="bg-[#111827] border border-white/[0.07] rounded-xl p-5">
        <p className="text-sm font-semibold text-slate-200 mb-4">Orders by Month</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data}>
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#475569" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#475569" }}
              axisLine={false}
              tickLine={false}
              width={30}
            />
            <Tooltip {...tooltipStyle} />
            <Bar dataKey="orders" fill="rgba(6,182,212,0.7)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}