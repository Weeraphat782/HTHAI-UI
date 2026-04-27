import { Link } from 'react-router-dom'
import {
  Search,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Trash2,
} from 'lucide-react'
import { AppShell } from './layout/AppShell'

type ActivityType = 'Marketing' | 'In-Store' | 'Birthday' | 'Thank You'
type ActivityStatus = 'Active' | 'Planned'

type ActivityRow = {
  id: string
  title: string
  description: string
  type: ActivityType
  assignLine1: string
  assignLine2?: string
  date: string
  time: string
  status: ActivityStatus
}

const activities: ActivityRow[] = [
  {
    id: '1',
    title: 'Spring Collection Launch Campaign',
    description: 'Social media and email campaign for spring collection launch',
    type: 'Marketing',
    assignLine1: 'Marketing Team',
    assignLine2: 'Isabella Martinez',
    date: '23/04/2026',
    time: '10:00 AM',
    status: 'Active',
  },
  {
    id: '2',
    title: 'VIP Preview Event at Icon Siam',
    description: 'Exclusive preview event for VIP clients at Icon Siam',
    type: 'In-Store',
    assignLine1: 'Marketing Team',
    assignLine2: 'Isabella Martinez',
    date: '23/04/2026',
    time: '10:00 AM',
    status: 'Active',
  },
  {
    id: '3',
    title: 'Holiday Thank You Campaign',
    description: 'Personalized thank you notes to all clients',
    type: 'Marketing',
    assignLine1: 'All Staff',
    date: '23/04/2026',
    time: '10:00 AM',
    status: 'Planned',
  },
  {
    id: '4',
    title: 'Personal Styling Sessions',
    description: 'One-on-one styling sessions for new collection',
    type: 'Marketing',
    assignLine1: 'All Staff',
    date: '23/04/2026',
    time: '10:00 AM',
    status: 'Active',
  },
  {
    id: '5',
    title: 'Birthday Month Campaign - April',
    description: 'Automated birthday greeting and special offers for April birthdays',
    type: 'Birthday',
    assignLine1: 'All Staff',
    date: '23/04/2026',
    time: '10:00 AM',
    status: 'Planned',
  },
  {
    id: '6',
    title: 'Holiday Thank You Campaign',
    description: 'Personalized thank you notes to all clients',
    type: 'Thank You',
    assignLine1: 'All Staff',
    date: '23/04/2026',
    time: '10:00 AM',
    status: 'Planned',
  },
]

function typePillClass(t: ActivityType) {
  switch (t) {
    case 'Marketing':
      return 'border border-[rgba(6,177,241,0.2)] bg-[rgba(6,177,241,0.12)] text-[#008ece]'
    case 'In-Store':
      return 'border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.12)] text-[#5548d8]'
    case 'Birthday':
      return 'border border-[rgba(237,64,48,0.2)] bg-[rgba(237,64,48,0.12)] text-[#df2917]'
    case 'Thank You':
      return 'border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.12)] text-[#5548d8]'
    default:
      return 'bg-[#f2f2f4] text-[#0a0c11]'
  }
}

function statusPillClass(s: ActivityStatus) {
  if (s === 'Active') {
    return 'border border-[rgba(64,155,63,0.2)] bg-[rgba(64,155,63,0.12)] text-[#338732]'
  }
  return 'border border-[rgba(255,195,10,0.2)] bg-[rgba(255,195,10,0.12)] text-[#e4a000]'
}

export function MarketingActivitiesPage() {
  return (
    <AppShell activeNav="marketing">
      <div
        className="space-y-6 px-6 pb-10 pt-6"
        data-figma-nodes="221:79891"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[500px] space-y-1">
            <h1 className="text-lg font-semibold leading-6 text-[#0a0c11]">
              Marketing & In-Store Activities
            </h1>
            <p className="text-sm leading-5 text-[#0a0c11]">
              Manage marketing campaigns, in-store events, and client outreach activities
            </p>
          </div>
          <Link
            to="/template-management/create"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 self-start rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] px-2 py-1 text-xs font-semibold text-white shadow-sm no-underline"
          >
            <Plus className="size-4" strokeWidth={2} />
            Create Template
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(['This Month', 'Next Month', '2 Months', '3 Months'] as const).map((label) => (
            <div
              key={label}
              className="rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 py-3"
            >
              <p className="text-[13px] text-[#5b616d]">{label}</p>
              <p className="text-[22px] font-bold leading-7 tracking-tight text-[#5548d8]">4</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex h-10 w-full min-w-[200px] max-w-[320px] items-center gap-2 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5">
              <Search className="size-[18px] shrink-0 text-[#5b616d]" strokeWidth={2} />
              <span className="text-[13px] text-[#5b616d]">Search activities</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="flex h-10 w-[146px] items-center justify-between gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-[13px] font-semibold text-[#0a0c11] shadow-sm"
              >
                All Types
                <ChevronDown className="size-[18px] text-[#5b616d]" strokeWidth={2} />
              </button>
              <button
                type="button"
                className="flex h-10 w-[146px] items-center justify-between gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-[13px] font-semibold text-[#0a0c11] shadow-sm"
              >
                All Status
                <ChevronDown className="size-[18px] text-[#5b616d]" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[rgba(0,0,0,0.12)] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#f2f2f4] text-[#5b616d]">
                    <th className="min-w-[220px] px-4 py-4 text-sm font-semibold">Activity Name</th>
                    <th className="w-[100px] px-2 py-4 text-sm font-semibold">Type</th>
                    <th className="min-w-[160px] px-2 py-4 text-sm font-semibold">Assign Team/Staff</th>
                    <th className="w-[120px] px-2 py-4 text-sm font-semibold">Date & Time</th>
                    <th className="w-[100px] px-2 py-4 text-sm font-semibold">Status</th>
                    <th className="w-[100px] px-4 py-4 text-sm font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((row) => (
                    <tr
                      key={row.id}
                      className="border-t border-[rgba(0,0,0,0.12)] bg-white"
                    >
                      <td className="max-w-[320px] px-4 py-3 align-top">
                        <p className="font-semibold text-[#0a0c11]">{row.title}</p>
                        <p className="mt-0.5 text-sm text-[#5b616d]">{row.description}</p>
                      </td>
                      <td className="px-2 py-3 align-top">
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold ${typePillClass(
                            row.type,
                          )}`}
                        >
                          {row.type}
                        </span>
                      </td>
                      <td className="px-2 py-3 align-top">
                        <p className="text-[13px] text-[#0a0c11]">{row.assignLine1}</p>
                        {row.assignLine2 && (
                          <p className="text-xs text-[#5b616d]">{row.assignLine2}</p>
                        )}
                      </td>
                      <td className="px-2 py-3 align-top">
                        <p className="text-[13px] text-[#0a0c11]">{row.date}</p>
                        <p className="text-xs text-[#5b616d]">{row.time}</p>
                      </td>
                      <td className="px-2 py-3 align-top">
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-semibold ${statusPillClass(
                            row.status,
                          )}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            className="inline-flex size-8 items-center justify-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#0a0c11] shadow-sm"
                            aria-label="Edit activity"
                          >
                            <Pencil className="size-4" strokeWidth={2} />
                          </button>
                          <button
                            type="button"
                            className="inline-flex size-8 items-center justify-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#5b616d] shadow-sm"
                            aria-label="Delete activity"
                          >
                            <Trash2 className="size-4" strokeWidth={2} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-0 pt-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded-lg bg-[#f2f2f4] text-[#8c929c]"
                aria-label="Previous page"
              >
                <ChevronLeft className="size-[18px]" />
              </button>
              <button
                type="button"
                className="h-8 min-w-8 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2 text-xs font-semibold text-[#0a0c11] shadow-sm"
              >
                1
              </button>
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded-lg bg-[#f2f2f4] text-[#8c929c]"
                aria-label="Next page"
              >
                <ChevronRight className="size-[18px]" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-[#8c929c]">Results per page:</span>
              <button
                type="button"
                className="flex h-8 items-center gap-1 rounded-lg border border-[rgba(0,0,0,0.06)] bg-white px-2 text-xs font-semibold text-[#5b616d] shadow-sm"
              >
                10
                <ChevronDown className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
