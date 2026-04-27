import { Link } from 'react-router-dom'
import {
  Search,
  Filter,
  ArrowUpDown,
  Star,
  Eye,
  TrendingDown,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react'
import { baseRows } from '../ClientModulePage'

function clientProfileSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'client'
}

const myRows = baseRows.slice(0, 8)

export function MyClientsTab() {
  return (
    <div className="space-y-4" data-figma-nodes="221:57677">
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
            <tbody>
              {myRows.map((row) => (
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
  )
}
