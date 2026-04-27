import { Filter, ChevronDown, Bell } from 'lucide-react'

const items = [
  { status: 'In Stock' as const, st: 'bg-[rgba(64,155,63,0.12)] text-[#338732] border-[rgba(64,155,63,0.2)]' },
  { status: 'Pre-Order' as const, st: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
  { status: 'Waitlist' as const, st: 'bg-stone-100 text-stone-700 border-stone-200' },
  { status: 'In Stock' as const, st: 'bg-[rgba(64,155,63,0.12)] text-[#338732] border-[rgba(64,155,63,0.2)]' },
  { status: 'Pre-Order' as const, st: 'bg-cyan-50 text-cyan-800 border-cyan-200' },
]

function Thumb() {
  return <div className="h-20 w-16 shrink-0 rounded border border-[rgba(0,0,0,0.08)] bg-[#d8d8dc]" />
}

export function WishlistTab() {
  return (
    <div data-figma-nodes="123:7963">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0a0c11]">Virtual Wishlist</h2>
          <p className="text-sm text-[#5b616d]">Explore client personalized virtual wishlist.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-3 text-xs font-semibold"
          >
            <Filter className="size-4" />
            Filter
          </button>
          <button
            type="button"
            className="inline-flex h-9 min-w-[120px] items-center justify-between gap-1 rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-3 text-xs font-semibold"
          >
            All Types
            <ChevronDown className="size-4 text-[#5b616d]" />
          </button>
        </div>
      </div>
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li
            key={i}
            className="flex flex-col gap-3 rounded-2xl border border-[rgba(0,0,0,0.1)] bg-white p-3 shadow-sm sm:flex-row sm:items-stretch"
          >
            <Thumb />
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#0a0c11]">Product Name</p>
                    <p className="text-xs text-[#5b616d]">SKU: CS-2940-2958</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${it.st}`}>
                      {it.status}
                    </span>
                    <p className="text-sm font-semibold text-[#0a0c11]">THB 250,000</p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-6 text-xs">
                  <span>
                    <span className="text-[#5b616d]">Category: </span>
                    <span className="text-[#0a0c11]">Accessories</span>
                  </span>
                  <span>
                    <span className="text-[#5b616d]">Added on: </span>
                    <span className="text-[#0a0c11]">12/04/2026</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="flex shrink-0 sm:items-start">
              <button
                type="button"
                className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-md bg-[#6f61ff] px-3 text-[10px] font-semibold text-white shadow-sm sm:w-auto"
              >
                <Bell className="size-3.5" />
                Notify
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
