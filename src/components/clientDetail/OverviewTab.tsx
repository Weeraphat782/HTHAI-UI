import { useState, type ReactNode } from 'react'
import {
  Copy,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Calendar,
  RefreshCw,
  DollarSign,
  BarChart3,
  ShoppingBag,
  Target,
  Pencil,
} from 'lucide-react'
import {
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { sampleClient, monthlySpending2025, categorySpend, categoryTotal } from './clientSampleData'
import { AppointmentModal } from './AppointmentModal'
import { PreferencesModal } from './PreferencesModal'

const lineTooltipClass =
  'rounded-lg border border-[rgba(0,0,0,0.12)] bg-white p-3 text-left text-[13px] shadow-lg'

function SpendingTooltip({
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
    <div className={lineTooltipClass}>
      <p className="font-semibold text-[#5b616d]">{label}</p>
      <p className="text-[#0a0c11]">
        Amount: <span className="font-semibold">THB {v.toLocaleString('en-US')}</span>
      </p>
    </div>
  )
}

export function OverviewTab() {
  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const [prefOpen, setPrefOpen] = useState(false)
  const [prefVariant, setPrefVariant] = useState<'empty' | 'filled'>('empty')

  return (
    <div className="space-y-4" data-figma-nodes="212:59471,212:59971,212:60474,187:13156,187:14264">
      <div className="flex flex-col gap-4 rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-sm md:flex-row md:items-start md:justify-between">
        <div className="flex gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#6f61ff] text-white">
            <span className="text-lg font-semibold">J</span>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-[#0a0c11]">{sampleClient.name}</h2>
              <span className="inline-flex items-center gap-1 text-sm text-[#0a0c11]">
                {sampleClient.id}
                <button type="button" className="text-[#5b616d]" aria-label="Copy ID">
                  <Copy className="size-4" />
                </button>
              </span>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#0a0c11]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-4 text-[#5b616d]" />
                {sampleClient.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="size-4 text-[#5b616d]" />
                {sampleClient.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-[#5b616d]" />
                {sampleClient.location}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-md border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.1)] px-2 py-0.5 text-xs font-semibold text-[#5548d8]">
                {sampleClient.segment}
              </span>
              <span className="rounded-md border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] px-2 py-0.5 text-xs font-medium text-[#0a0c11]">
                Client Advisor: {sampleClient.advisorYou ? 'You' : 'Name'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-3 text-xs font-semibold"
            >
              <MessageCircle className="size-4" />
              Message
            </button>
            <button
              type="button"
              onClick={() => setAppointmentOpen(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-3 text-xs font-semibold"
            >
              <Calendar className="size-4" />
              Book Appointment
            </button>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5548d8]"
          >
            <RefreshCw className="size-3.5" />
            Refresh Profile
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={<DollarSign className="size-4" />} label="Total Life Time Spending" value="THB 500,000" />
        <Kpi icon={<BarChart3 className="size-4" />} label="12 Months Spending" value="THB 360,000" />
        <Kpi icon={<ShoppingBag className="size-4" />} label="Avg Transaction" value="THB 46,000" />
        <Kpi icon={<Target className="size-4" />} label="Propensity Score" value="72%" />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-sm">
          <h3 className="text-[15px] font-semibold text-[#0a0c11]">Monthly Spending Trend</h3>
          <div className="mt-4 h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlySpending2025} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: '#5b616d' }} axisLine={false} tickLine={false} />
                <YAxis
                  domain={[0, 90000]}
                  tick={{ fontSize: 11, fill: '#5b616d' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip content={<SpendingTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#6f61ff"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#6f61ff' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-center text-xs text-[#5b616d]">2025</p>
        </section>

        <section className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-sm">
          <h3 className="text-[15px] font-semibold text-[#0a0c11]">Spend By Category</h3>
          <div className="relative mt-2 flex min-h-[280px] items-center justify-center">
            <div className="h-[240px] w-full max-w-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categorySpend}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={88}
                    paddingAngle={1}
                    dataKey="value"
                    nameKey="name"
                  >
                    {categorySpend.map((c) => (
                      <Cell key={c.name} fill={c.color} stroke="#fff" strokeWidth={1} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <p className="pointer-events-none absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 text-lg font-semibold text-[#0a0c11]">
              {categoryTotal.toLocaleString('en-US', { maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 pl-2 text-xs text-[#5b616d]">
            {categorySpend.map((c) => (
              <div key={c.name} className="flex items-center justify-between gap-1">
                <span className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full" style={{ background: c.color }} />
                  {c.name}
                </span>
                <span className="font-medium text-[#0a0c11]">{c.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[15px] font-semibold text-[#0a0c11]">Client Preferences &amp; Notes</h3>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPrefVariant('empty')
                setPrefOpen(true)
              }}
              className="inline-flex items-center gap-1 rounded-md border border-[rgba(0,0,0,0.06)] px-2 py-1 text-xs font-semibold"
            >
              <Pencil className="size-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                setPrefVariant('filled')
                setPrefOpen(true)
              }}
              className="text-xs font-semibold text-[#5548d8] hover:underline"
            >
              View with sample data
            </button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-[#0a0c11]">Interested Categories</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['Ready-to-Wear', 'Accessories', 'Perfume', 'Suit'].map((c) => (
                <span
                  key={c}
                  className="rounded-md border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.08)] px-2 py-0.5 text-xs font-medium text-[#5548d8]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-[#0a0c11]">Communication Preference</p>
            <div className="mt-2 flex gap-1.5">
              {['Email', 'Phone'].map((c) => (
                <span
                  key={c}
                  className="rounded-md border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] px-2 py-0.5 text-xs"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm font-medium text-[#0a0c11]">Preferences &amp; Tags</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['VIP', 'Suits Enthusiast', 'Annual Event Attendee', 'High Potential Customer'].map((c) => (
              <span key={c} className="rounded-md border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] px-2 py-0.5 text-xs">
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 border-t border-[rgba(0,0,0,0.06)] pt-4">
          <p className="text-sm font-medium text-[#0a0c11]">Notes</p>
          <p className="mt-1 text-sm leading-relaxed text-[#5b616d]">
            Prefers classic styles with modern touches. Birthday: March 15. Interested in sustainable fashion. Regular
            customer at Icon Siam branch. Appreciates personal styling sessions.
          </p>
        </div>
      </section>

      <AppointmentModal open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
      <PreferencesModal
        open={prefOpen}
        onClose={() => setPrefOpen(false)}
        variant={prefVariant}
      />
    </div>
  )
}

function Kpi({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#5b616d]">
        <span className="text-[#5b616d]">{icon}</span>
        {label}
      </div>
      <p className="text-lg font-bold text-[#0a0c11]">{value}</p>
    </div>
  )
}
