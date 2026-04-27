import { type ReactNode } from 'react'
import {
  Check,
  Cake,
  Mail,
  AlertTriangle,
  UserPlus,
  Users,
  Star,
  ChevronDown,
} from 'lucide-react'
import { AppShell } from './layout/AppShell'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Area,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
const weeklyData = [
  { day: 'Mon', tasks: 12, clients: 10 },
  { day: 'Tue', tasks: 18, clients: 14 },
  { day: 'Wed', tasks: 15, clients: 12 },
  { day: 'Thu', tasks: 22, clients: 17 },
  { day: 'Fri', tasks: 14, clients: 11 },
  { day: 'Sat', tasks: 9, clients: 7 },
  { day: 'Sun', tasks: 7, clients: 5 },
]

const revenueData = [
  { month: 'Jan', value: 45000 },
  { month: 'Feb', value: 58000 },
  { month: 'Mar', value: 52000 },
  { month: 'Apr', value: 82400 },
  { month: 'May', value: 72000 },
  { month: 'Jun', value: 91000 },
]

const segmentData = [
  { name: 'VIC Clients', value: 234, color: '#8979ff' },
  { name: 'Regular Clients', value: 145, color: '#f4a4c4' },
  { name: 'New Clients', value: 120, color: '#5ec8e8' },
  { name: 'Inactive Clients', value: 74, color: '#f5a524' },
]

const storeRows = [
  {
    store: 'Giorgio Armani Icon Siam',
    sale: 'THB 120,000',
    clients: '120',
    bookings: '43',
    growth: '38%',
    up: false,
  },
  {
    store: 'Giorgio Armani Central World',
    sale: 'THB 120,000',
    clients: '120',
    bookings: '43',
    growth: '38%',
    up: true,
  },
  {
    store: 'Giorgio Armani Central Floresta Phuket',
    sale: 'THB 120,000',
    clients: '120',
    bookings: '43',
    growth: '38%',
    up: true,
  },
  {
    store: 'Giorgio Armani Central Village',
    sale: 'THB 120,000',
    clients: '120',
    bookings: '43',
    growth: '38%',
    up: true,
  },
  {
    store: 'Giorgio Armani Emporium',
    sale: 'THB 120,000',
    clients: '120',
    bookings: '43',
    growth: '38%',
    up: false,
  },
]

const tooltipCardClass =
  'rounded-lg border border-[rgba(0,0,0,0.12)] bg-white p-3 text-left shadow-[0px_72px_72px_-36px_rgba(0,0,0,0.03),0px_20px_20px_-12px_rgba(0,0,0,0.03),0px_3px_3px_-1.5px_rgba(0,0,0,0.03),0px_1px_1px_-0.5px_rgba(0,0,0,0.03)]'

function WeeklyTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ dataKey?: string; value?: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const tasks = payload.find((p) => p.dataKey === 'tasks')?.value as number
  const clients = payload.find((p) => p.dataKey === 'clients')?.value as number
  return (
    <div className={`${tooltipCardClass} w-[146px]`}>
      <p className="text-[13px] font-semibold leading-6 text-[#5b616d]">{label}</p>
      <p className="text-[13px] leading-6">
        <span className="text-[#5b616d]">Task: </span>
        <span className="font-semibold text-[#0a0c11]">{tasks}</span>
      </p>
      <p className="text-[13px] leading-6">
        <span className="text-[#5b616d]">Clients: </span>
        <span className="font-semibold text-[#0a0c11]">{clients}</span>
      </p>
    </div>
  )
}

function RevenueTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value?: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const v = payload[0].value as number
  return (
    <div className={`${tooltipCardClass} w-[146px]`}>
      <p className="text-[13px] leading-6">
        <span className="text-[#5b616d]">{label}: </span>
        <span className="font-semibold text-[#5548d8]">THB {v.toLocaleString('en-US')}</span>
      </p>
    </div>
  )
}

function SegmentTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ name?: string; value?: number }>
}) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  const name = p.name as string
  const value = p.value as number
  return (
    <div className={`${tooltipCardClass} min-w-[140px]`}>
      <p className="text-[13px] font-semibold leading-6 text-[#5b616d]">{name}</p>
      <p className="text-[13px] font-semibold leading-6 text-[#5548d8]">{value}</p>
    </div>
  )
}

export function Dashboard() {
  return (
    <AppShell activeNav="dashboard">
      <div
        className="space-y-6 px-6 pb-10 pt-6"
        data-figma-nodes="139:7106,359:46004,359:48502,448:41392,448:42502"
      >
          <div className="max-w-[500px] space-y-1">
            <h1 className="text-lg font-semibold leading-6 text-[#0a0c11]">Dashboard Overview</h1>
            <p className="text-[13px] leading-5 text-[#5b616d]">
              Monitor your tasks, client interactions, store performance, and team metrics easily.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <KpiCard label="Task Due Today" value="4" iconWrap="bg-[#e9e6ff]" icon={<Check className="size-5 text-[#5548d8]" />} />
            <KpiCard
              label="Birthday This Month"
              value="5"
              iconWrap="bg-[#ffe3fd]"
              icon={<Cake className="size-5 text-pink-600" />}
            />
            <KpiCard
              label="Follow-Up"
              value="8"
              iconWrap="bg-[#dff3ff]"
              icon={<Mail className="size-5 text-sky-600" />}
            />
            <KpiCard
              label="Overdue Tasks"
              value="12"
              iconWrap="bg-[#ffe4e1]"
              icon={<AlertTriangle className="size-5 text-red-600" />}
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <KpiStat
              label="Active Clients"
              value="342"
              iconWrap="bg-[#fffbc4]"
              icon={<Users className="size-5 text-amber-700" />}
              trend="up"
              trendText="18% from last month"
            />
            <KpiStat
              label="New Clients"
              value="12"
              iconWrap="bg-[#ececf0]"
              icon={<UserPlus className="size-5 text-[#5b616d]" />}
              trend="down"
              trendText="5% from last month"
            />
            <KpiStat
              label="VIC Clients"
              value="190"
              iconWrap="bg-[rgba(244,181,181,0.33)]"
              icon={<Star className="size-5 text-rose-600" />}
              trend="up"
              trendText="8% from last month"
            />
            <KpiStat
              label="Total Revenue"
              value="THB 912,000"
              iconWrap="bg-[#e3f6e2]"
              icon={<span className="text-base font-bold text-emerald-700">฿</span>}
              trend="up"
              trendText="40% from last month"
            />
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            <section className="flex min-h-[400px] flex-col rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 pb-4 pt-6">
              <div className="mb-4 space-y-0">
                <h2 className="text-[15px] font-semibold leading-6 text-[#0a0c11]">Weekly Activities</h2>
                <p className="text-[13px] leading-5 text-[#5b616d]">
                  Tasks and clients interaction this week
                </p>
              </div>
              <div className="min-h-0 flex-1">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={weeklyData} barGap={4} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.7)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 30]}
                      tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.7)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      content={<WeeklyTooltip />}
                      cursor={{ fill: 'rgba(137,121,255,0.06)' }}
                    />
                    <Bar dataKey="tasks" fill="#8979ff" radius={[4, 4, 0, 0]} maxBarSize={16} name="Tasks" />
                    <Bar dataKey="clients" fill="#4293fe" radius={[4, 4, 0, 0]} maxBarSize={16} name="Clients" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <span className="flex items-center gap-1 text-xs text-[rgba(0,0,0,0.7)]">
                  <span className="size-3 rounded-sm bg-[#8979ff]" /> Tasks
                </span>
                <span className="flex items-center gap-1 text-xs text-[rgba(0,0,0,0.7)]">
                  <span className="size-3 rounded-sm bg-[#4293fe]" /> Clients
                </span>
              </div>
            </section>

            <section className="flex min-h-[400px] flex-col rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 pb-4 pt-6">
              <div className="mb-4 space-y-0">
                <h2 className="text-[15px] font-semibold leading-6 text-[#0a0c11]">
                  Revenue Trend (Last 6 Months)
                </h2>
                <p className="text-[13px] leading-5 text-[#5b616d]">Monthly revenue performance</p>
              </div>
              <div className="min-h-0 flex-1">
                <ResponsiveContainer width="100%" height={280}>
                  <ComposedChart data={revenueData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8979ff" stopOpacity={0.22} />
                        <stop offset="100%" stopColor="#8979ff" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.7)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(v) => `${v / 1000}K`}
                      domain={[0, 100000]}
                      tick={{ fontSize: 12, fill: 'rgba(0,0,0,0.7)' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<RevenueTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#8979ff"
                      strokeWidth={2}
                      fill="url(#revenueFill)"
                      dot={{ r: 5, fill: '#fff', stroke: '#8979ff', strokeWidth: 2 }}
                      activeDot={{ r: 6 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center pt-2">
                <span className="flex items-center gap-1 text-xs text-[rgba(0,0,0,0.7)]">
                  <span className="relative flex h-4 w-4 items-center justify-center">
                    <span className="absolute h-0.5 w-4 bg-[#8979ff]" />
                    <span className="size-2 rounded-full border-2 border-[#8979ff] bg-white" />
                  </span>
                  2026
                </span>
              </div>
            </section>
          </div>

          <div className="grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
            <section className="flex flex-col gap-5 rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 pb-4 pt-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-semibold leading-6 text-[#0a0c11]">Store Performance</h2>
                  <p className="text-sm leading-5 text-[#5b616d]">Sales and activities by store location</p>
                </div>
                <button
                  type="button"
                  className="flex h-8 min-w-[119px] items-center justify-between gap-1 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.85)] px-2 text-xs font-semibold shadow-sm backdrop-blur-sm"
                >
                  All Stores
                  <ChevronDown className="size-4" />
                </button>
              </div>
              <div className="overflow-x-auto rounded-lg border border-[rgba(0,0,0,0.12)]">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#f2f2f4] text-[#5b616d]">
                      <th className="px-4 py-4 text-sm font-semibold">Store</th>
                      <th className="w-[100px] px-2 py-4 text-sm font-semibold">Sale</th>
                      <th className="w-20 px-2 py-4 text-sm font-semibold">Clients</th>
                      <th className="w-20 px-2 py-4 text-sm font-semibold">Bookings</th>
                      <th className="w-20 px-2 py-4 text-sm font-semibold">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {storeRows.map((row) => (
                      <tr
                        key={row.store}
                        className="border-t border-[rgba(0,0,0,0.12)] bg-white"
                      >
                        <td className="px-4 py-3 text-[#0a0c11]">{row.store}</td>
                        <td className="px-2 py-3">{row.sale}</td>
                        <td className="px-2 py-3">{row.clients}</td>
                        <td className="px-2 py-3">{row.bookings}</td>
                        <td className="px-2 py-3">
                          <span
                            className={`inline-flex items-center gap-1 ${row.up ? 'text-[#338732]' : 'text-[#df2917]'}`}
                          >
                            <span className="text-xs" aria-hidden>
                              {row.up ? '↗' : '↘'}
                            </span>
                            {row.growth}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="flex flex-col gap-5 rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 pb-4 pt-6">
              <div>
                <h2 className="text-[15px] font-semibold leading-6 text-[#0a0c11]">Client Segments</h2>
                <p className="text-[13px] leading-5 text-[#5b616d]">Distribution by tier</p>
              </div>
              <div className="relative mx-auto flex w-full max-w-[280px] flex-col items-center">
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={segmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={68}
                      outerRadius={100}
                      paddingAngle={1}
                      dataKey="value"
                      nameKey="name"
                    >
                      {segmentData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} stroke="#fff" strokeWidth={1} />
                      ))}
                    </Pie>
                    <Tooltip content={<SegmentTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <p className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 text-2xl font-semibold text-[rgba(0,0,0,0.9)]">
                  573
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-[rgba(0,0,0,0.7)]">
                {segmentData.map((s) => (
                  <div key={s.name} className="flex items-center gap-1 p-1">
                    <span className="size-3 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
    </AppShell>
  )
}

function KpiCard({
  label,
  value,
  icon,
  iconWrap,
}: {
  label: string
  value: string
  icon: ReactNode
  iconWrap: string
}) {
  return (
    <div className="flex w-[264px] max-w-full flex-wrap items-center justify-between gap-2.5 rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 py-5">
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-[13px] font-semibold leading-6 text-[#5b616d]">{label}</p>
        <p className="text-[22px] font-bold leading-7 tracking-tight text-[#0a0c11]">{value}</p>
      </div>
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${iconWrap}`}
      >
        {icon}
      </div>
    </div>
  )
}

function KpiStat({
  label,
  value,
  icon,
  iconWrap,
  trend,
  trendText,
}: {
  label: string
  value: string
  icon: ReactNode
  iconWrap: string
  trend: 'up' | 'down'
  trendText: string
}) {
  return (
    <div className="flex min-w-[200px] flex-1 flex-col gap-2 rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 py-5">
      <div className="flex items-start justify-between gap-1">
        <div className="space-y-1">
          <p className="text-[13px] font-semibold leading-6 text-[#5b616d]">{label}</p>
          <p className="text-[22px] font-bold leading-7 tracking-tight text-[#0a0c11]">{value}</p>
        </div>
        <div className={`flex size-10 shrink-0 items-center justify-center rounded-full ${iconWrap}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-0.5 text-[13px]">
        <span className={trend === 'up' ? 'text-[#338732]' : 'text-[#df2917]'} aria-hidden>
          {trend === 'up' ? '↑' : '↓'}
        </span>
        <span className={trend === 'up' ? 'text-[#338732]' : 'text-[#df2917]'}>{trendText}</span>
      </div>
    </div>
  )
}
