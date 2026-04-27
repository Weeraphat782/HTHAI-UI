import {
  Pencil,
  Mail,
  Phone,
  Building2,
  MapPin,
  Calendar,
  CreditCard,
  MessageSquare,
  Gift,
  Cake,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ComposedChart,
  Area,
} from 'recharts'

const monthlySales = [
  { m: 'Jan', v: 120000 },
  { m: 'Feb', v: 180000 },
  { m: 'Mar', v: 200000 },
  { m: 'Apr', v: 229000 },
  { m: 'May', v: 310000 },
  { m: 'Jun', v: 280000 },
  { m: 'Jul', v: 350000 },
  { m: 'Aug', v: 290000 },
  { m: 'Sep', v: 400000 },
  { m: 'Oct', v: 370000 },
  { m: 'Nov', v: 450000 },
  { m: 'Dec', v: 420000 },
]

const saleByCategory = [
  { name: 'Ready-to-Wear', value: 470000 },
  { name: 'Accessories', value: 229000 },
  { name: 'Shoes', value: 40000 },
  { name: 'Bags', value: 270000 },
  { name: 'Watches', value: 20000 },
]

function LineTip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value?: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const v = payload[0].value ?? 0
  return (
    <div className="rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-3 py-2 text-[13px] shadow-lg">
      <p className="font-semibold text-[#5b616d]">{label}</p>
      <p className="text-[#0a0c11]">
        THB {v.toLocaleString('en-US')}
      </p>
    </div>
  )
}

function BarTip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ name?: string; value?: number }>
}) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  return (
    <div className="rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-3 py-2 text-[13px] shadow-lg">
      <p className="text-[#5b616d]">{p.name}</p>
      <p className="font-semibold text-[#0a0c11]">Sale: THB {(p.value ?? 0).toLocaleString('en-US')}</p>
    </div>
  )
}

export function ProfileOverviewTab() {
  return (
    <div
      className="grid gap-4 lg:grid-cols-[minmax(0,360px)_1fr]"
      data-figma-nodes="221:61524,221:61977"
    >
      <div className="space-y-4">
        <section className="relative rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
          <button
            type="button"
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2 py-1 text-xs font-semibold text-[#0a0c11]"
          >
            <Pencil className="size-3.5" />
            Edit Profile
          </button>
          <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-[#6f61ff] text-white">
            <span className="text-2xl font-semibold">IM</span>
          </div>
          <h2 className="text-lg font-bold text-[#0a0c11]">Isabella Martinez</h2>
          <p className="text-sm text-[#5b616d]">Senior Client Advisor</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-[#5b616d]" />
              isabella.m@hthai.co.th
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-[#5b616d]" />
              0812345678
            </li>
            <li className="flex items-start gap-2">
              <Building2 className="mt-0.5 size-4 shrink-0 text-[#5b616d]" />
              Client Relations
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#5b616d]" />
              Icon Siam, Bangkok
            </li>
          </ul>
          <p className="mb-1 mt-3 text-xs font-semibold text-[#5b616d]">Languages</p>
          <div className="flex flex-wrap gap-1.5">
            {['English', 'Thai', 'Chinese'].map((l) => (
              <span
                key={l}
                className="rounded-md border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.1)] px-2 py-0.5 text-xs font-medium text-[#5548d8]"
              >
                {l}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-[#0a0c11]">Quick stats</h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#5b616d]">Total Clients</dt>
              <dd className="font-semibold text-[#0a0c11]">47</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5b616d]">VIC Clients</dt>
              <dd className="font-semibold text-[#0a0c11]">8</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5b616d]">Retention Rate</dt>
              <dd className="font-semibold text-[#338732]">94%</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#5b616d]">Target Achievement</dt>
              <dd className="font-semibold text-[#338732]">112%</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-[#0a0c11]">This week summary</h3>
          <ul className="mt-3 space-y-2.5 text-sm text-[#0a0c11]">
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#5b616d]">
                <Calendar className="size-4 text-[#5548d8]" />
                Appointment
              </span>
              <span className="font-semibold">3</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#5b616d]">
                <CreditCard className="size-4 text-[#5548d8]" />
                Transactions
              </span>
              <span className="font-semibold">8</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#5b616d]">
                <MessageSquare className="size-4 text-[#5548d8]" />
                Follow-ups
              </span>
              <span className="font-semibold">4</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#5b616d]">
                <Gift className="size-4 text-[#5548d8]" />
                Birthday
              </span>
              <span className="font-semibold">1</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#5b616d]">
                <Cake className="size-4 text-[#5548d8]" />
                Birthday
              </span>
              <span className="font-semibold">1</span>
            </li>
          </ul>
        </section>
      </div>

      <div className="min-w-0 space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-[#5b616d]">Total Sales (This Month)</p>
            <p className="mt-1 text-lg font-bold text-[#0a0c11]">THB 500,000</p>
            <p className="mt-1 inline-flex items-center gap-0.5 text-xs font-semibold text-[#338732]">
              <TrendingUp className="size-3.5" />
              +18% from last month
            </p>
          </div>
          <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-[#5b616d]">Active Clients</p>
            <p className="mt-1 text-lg font-bold text-[#0a0c11]">12</p>
            <p className="mt-1 inline-flex items-center gap-0.5 text-xs font-semibold text-[#df2917]">
              <TrendingDown className="size-3.5" />
              -5% from last month
            </p>
          </div>
          <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold text-[#5b616d]">Avg. Transaction Value</p>
            <p className="mt-1 text-lg font-bold text-[#0a0c11]">THB 80,000</p>
            <p className="mt-1 inline-flex items-center gap-0.5 text-xs font-semibold text-[#338732]">
              <TrendingUp className="size-3.5" />
              +8% from last 6 months
            </p>
          </div>
        </div>

        <section className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-[#0a0c11]">Monthly Sale Performance</h3>
          <div className="mt-2 h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlySales} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="mpSaleFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8979ff" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#8979ff" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: '#5b616d' }} axisLine={false} tickLine={false} />
                <YAxis
                  tickFormatter={(x) => `${x / 1000}K`}
                  domain={[0, 500000]}
                  tick={{ fontSize: 11, fill: '#5b616d' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<LineTip />} />
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="#8979ff"
                  strokeWidth={2}
                  fill="url(#mpSaleFill)"
                  dot={{ r: 3, fill: '#fff', stroke: '#8979ff', strokeWidth: 2 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-center text-xs text-[#5b616d]">Hover points for amounts (e.g. Apr: THB 229,000)</p>
        </section>

        <section className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-[#0a0c11]">Sale by Category</h3>
          <div className="mt-2 h-[220px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={saleByCategory}
                layout="vertical"
                margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.06)" />
                <XAxis
                  type="number"
                  domain={[0, 500000]}
                  tickFormatter={(x) => `${x / 1000}K`}
                  tick={{ fontSize: 11, fill: '#5b616d' }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                  tick={{ fontSize: 11, fill: '#5b616d' }}
                />
                <Tooltip content={<BarTip />} cursor={{ fill: 'rgba(137,121,255,0.08)' }} />
                <Bar dataKey="value" fill="#a99fff" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  )
}
