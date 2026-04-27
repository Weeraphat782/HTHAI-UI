import { Link, useLocation } from 'react-router-dom'
import {
  Search,
  FileDown,
  Plus,
  ChevronDown,
  Filter,
  ArrowUpDown,
  Star,
  Eye,
  TrendingDown,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { AppShell } from './layout/AppShell'

const EMPTY_ILLUSTRATION =
  'https://www.figma.com/api/mcp/asset/a4a7602a-b9e5-4532-af33-f76e06a53b65'

function clientProfileSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'client'
}

export type ClientModuleView = 'all' | 'vic' | 'my' | 'my-empty'

export const baseRows = [
  {
    name: 'John Doe',
    id: 'BC123456789',
    phone: '0687654321',
    email: 'johndoe@gmail.com',
    segment: 'Regular' as const,
    spend: '33,960',
    propensityPct: 38,
    propensityUp: false,
    lastPurchase: '29/12/2025',
    status: 'In-active' as const,
    starred: true,
  },
  {
    name: 'Emma Wilson',
    id: 'BC223456789',
    phone: '0891234567',
    email: 'emma.w@gmail.com',
    segment: 'VIC' as const,
    spend: '128,500',
    propensityPct: 12,
    propensityUp: true,
    lastPurchase: '20/12/2025',
    status: 'Active' as const,
    starred: true,
  },
  {
    name: 'Liam Brown',
    id: 'BC323456789',
    phone: '0612345678',
    email: 'liam.b@mail.com',
    segment: 'New' as const,
    spend: '8,200',
    propensityPct: 24,
    propensityUp: false,
    lastPurchase: '15/12/2025',
    status: 'Active' as const,
    starred: false,
  },
  {
    name: 'Olivia Lee',
    id: 'BC423456789',
    phone: '0823456789',
    email: 'olivia.lee@mail.com',
    segment: 'VIC' as const,
    spend: '210,000',
    propensityPct: 5,
    propensityUp: true,
    lastPurchase: '10/12/2025',
    status: 'Active' as const,
    starred: true,
  },
  {
    name: 'Noah Park',
    id: 'BC523456789',
    phone: '0934567890',
    email: 'noah.park@gmail.com',
    segment: 'Regular' as const,
    spend: '45,100',
    propensityPct: 18,
    propensityUp: true,
    lastPurchase: '05/12/2025',
    status: 'In-active' as const,
    starred: false,
  },
  {
    name: 'Ava Chen',
    id: 'BC623456789',
    phone: '0945678901',
    email: 'ava.c@mail.com',
    segment: 'VIC' as const,
    spend: '156,800',
    propensityPct: 42,
    propensityUp: false,
    lastPurchase: '01/12/2025',
    status: 'Active' as const,
    starred: true,
  },
  {
    name: 'Mason Kim',
    id: 'BC723456789',
    phone: '0956789012',
    email: 'mason.kim@gmail.com',
    segment: 'New' as const,
    spend: '12,400',
    propensityPct: 9,
    propensityUp: true,
    lastPurchase: '28/11/2025',
    status: 'Active' as const,
    starred: false,
  },
  {
    name: 'Sophia Ng',
    id: 'BC823456789',
    phone: '0967890123',
    email: 'sophia.ng@mail.com',
    segment: 'Regular' as const,
    spend: '67,300',
    propensityPct: 31,
    propensityUp: false,
    lastPurchase: '22/11/2025',
    status: 'In-active' as const,
    starred: false,
  },
  {
    name: 'James Taylor',
    id: 'BC923456789',
    phone: '0978901234',
    email: 'james.t@mail.com',
    segment: 'VIC' as const,
    spend: '189,000',
    propensityPct: 15,
    propensityUp: true,
    lastPurchase: '18/11/2025',
    status: 'Active' as const,
    starred: true,
  },
  {
    name: 'Mia Rogers',
    id: 'BC1023456789',
    phone: '0989012345',
    email: 'mia.r@gmail.com',
    segment: 'Regular' as const,
    spend: '29,800',
    propensityPct: 22,
    propensityUp: false,
    lastPurchase: '12/11/2025',
    status: 'Active' as const,
    starred: false,
  },
]

function getRowsForView(view: ClientModuleView) {
  if (view === 'my-empty') return []
  if (view === 'vic') return baseRows.filter((r) => r.segment === 'VIC')
  if (view === 'my') return baseRows.slice(0, 10)
  return baseRows
}

function tabClass(active: boolean, dark?: boolean) {
  if (dark) {
    return active
      ? 'border border-[rgba(0,0,0,0.09)] bg-[#0a0c11] text-white shadow-[0px_1px_1px_0px_rgba(0,0,0,0.03)]'
      : 'border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#0a0c11] shadow-[0px_2px_1.5px_0px_rgba(0,0,0,0.03)]'
  }
  return active
    ? 'border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#0a0c11] shadow-[0px_2px_1.5px_0px_rgba(0,0,0,0.03)]'
    : 'border border-[rgba(0,0,0,0.06)] bg-white/80 text-[#5b616d] shadow-[0px_2px_1.5px_0px_rgba(0,0,0,0.03)]'
}

export function ClientModulePage({ view }: { view: ClientModuleView }) {
  const location = useLocation()
  const rows = getRowsForView(view)

  const isAll = location.pathname === '/client-module' || location.pathname === '/client-module/'
  const isVic = location.pathname === '/client-module/vic'
  const isMyRoute =
    location.pathname === '/client-module/my' || location.pathname === '/client-module/my/empty'

  return (
    <AppShell activeNav="clients">
      <div
        className="space-y-6 px-6 pb-10 pt-6"
        data-figma-nodes="212:38446,89:9084,89:9831,91:13084"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[500px] space-y-1">
              <h1 className="text-lg font-semibold leading-6 text-[#0a0c11]">Client Module</h1>
              <p className="text-sm leading-5 text-[#0a0c11]">
                Manage and view your client portfolio
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="relative flex h-8 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2 py-1 text-xs font-semibold text-[#0a0c11] shadow-sm backdrop-blur-sm"
              >
                <FileDown className="size-4" strokeWidth={2} />
                Download CSV
              </button>
              <button
                type="button"
                className="relative flex h-8 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] px-2 py-1 text-xs font-semibold text-white shadow-sm"
              >
                <Plus className="size-4" strokeWidth={2} />
                Add Client
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/client-module"
              className={`inline-flex h-7 items-center rounded-lg px-2.5 text-xs font-semibold backdrop-blur-sm ${tabClass(isAll)}`}
            >
              All Clients (89)
            </Link>
            <Link
              to="/client-module/vic"
              className={`inline-flex h-7 items-center rounded-lg px-2.5 text-xs font-semibold backdrop-blur-sm ${tabClass(isVic)}`}
            >
              VIC (32)
            </Link>
            <Link
              to={
                location.pathname === '/client-module/my/empty'
                  ? '/client-module/my/empty'
                  : '/client-module/my'
              }
              className={`inline-flex h-7 items-center rounded-lg px-2.5 text-xs font-semibold backdrop-blur-sm ${tabClass(
                isMyRoute,
                true,
              )}`}
            >
              My Clients (10)
            </Link>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex h-10 w-full min-w-[200px] max-w-[320px] items-center gap-2 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5">
                <Search className="size-[18px] shrink-0 text-[#5b616d]" strokeWidth={2} />
                <span className="truncate text-[13px] text-[#8c929c]">
                  Search client by Name, Phone Number or Email
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="relative flex h-10 w-24 items-center justify-center gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-[13px] font-semibold text-[#0a0c11] shadow-sm backdrop-blur-sm"
                >
                  <Filter className="size-[18px]" strokeWidth={2} />
                  Filter By
                </button>
                <button
                  type="button"
                  className="relative flex h-10 min-w-[146px] items-center justify-between gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-[13px] font-semibold text-[#0a0c11] shadow-sm backdrop-blur-sm"
                >
                  <span className="flex items-center gap-1.5">
                    <ArrowUpDown className="size-[18px]" strokeWidth={2} />
                    Sort By
                  </span>
                  <ChevronDown className="size-[18px] text-[#5b616d]" strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-[rgba(0,0,0,0.12)] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#f2f2f4] text-[#5b616d]">
                      <th className="w-[200px] px-4 py-4 text-sm font-semibold">Client</th>
                      <th className="w-[93px] px-2 py-4 text-sm font-semibold">Phone Number</th>
                      <th className="w-[130px] px-2 py-4 text-sm font-semibold">Email</th>
                      <th className="w-[90px] px-2 py-4 text-sm font-semibold">Segmentation</th>
                      <th className="min-w-[100px] px-2 py-4 text-sm font-semibold">12 Month Spend</th>
                      <th className="min-w-[72px] px-2 py-4 text-sm font-semibold">Propensity</th>
                      <th className="min-w-[88px] px-2 py-4 text-sm font-semibold">Last Purchase</th>
                      <th className="w-[70px] px-2 py-4 text-sm font-semibold">Status</th>
                      <th className="min-w-[100px] px-4 py-4 text-sm font-semibold">Action</th>
                    </tr>
                  </thead>
                  {rows.length > 0 ? (
                    <tbody>
                      {rows.map((row) => (
                        <tr
                          key={row.id}
                          className="border-t border-[rgba(0,0,0,0.12)] bg-white"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Star
                                className={`size-4 shrink-0 ${
                                  row.starred ? 'fill-amber-400 text-amber-400' : 'text-[#c4c4c4]'
                                }`}
                                strokeWidth={1.5}
                              />
                              <div>
                                <p className="font-semibold text-[#0a0c11]">{row.name}</p>
                                <p className="text-sm text-[#0a0c11]">{row.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-2 py-3 text-[#0a0c11]">{row.phone}</td>
                          <td className="px-2 py-3 text-[#0a0c11]">{row.email}</td>
                          <td className="px-2 py-3 text-[#0a0c11]">{row.segment}</td>
                          <td className="px-2 py-3 text-[#0a0c11]">{row.spend}</td>
                          <td className="px-2 py-3">
                            <span
                              className={`inline-flex items-center gap-0.5 ${
                                row.propensityUp ? 'text-[#338732]' : 'text-[#df2917]'
                              }`}
                            >
                              {row.propensityUp ? (
                                <TrendingUp className="size-3.5" strokeWidth={2} />
                              ) : (
                                <TrendingDown className="size-3.5" strokeWidth={2} />
                              )}
                              {row.propensityPct}%
                            </span>
                          </td>
                          <td className="px-2 py-3 text-[#0a0c11]">{row.lastPurchase}</td>
                          <td className="px-2 py-3">
                            <span
                              className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                                row.status === 'Active'
                                  ? 'bg-[#e3f6e2] text-[#0a0c11]'
                                  : 'bg-[rgba(242,242,244,0.8)] text-[#0a0c11]'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Link
                              to={`/client-module/client/${clientProfileSlug(row.name)}/overview`}
                              className="inline-flex h-6 items-center gap-1 rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-1.5 text-[10px] font-semibold text-[#0a0c11] shadow-sm no-underline"
                            >
                              <Eye className="size-3.5" strokeWidth={2} />
                              View Detail
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  ) : null}
                </table>
              </div>

              {rows.length === 0 && (
                <div className="relative flex min-h-[400px] flex-col items-center justify-center px-4 py-16">
                  <img
                    src={EMPTY_ILLUSTRATION}
                    alt=""
                    className="mb-4 h-32 w-auto object-contain"
                  />
                  <p className="text-center text-[13px] text-[#5b616d]">
                    Currently, we do not have any data available from our clients.
                  </p>
                </div>
              )}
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
      </div>
    </AppShell>
  )
}
