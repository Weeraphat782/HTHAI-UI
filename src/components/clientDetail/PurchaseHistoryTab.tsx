import { useState } from 'react'
import { Calendar, MapPin, Package, Shirt, ChevronDown, ChevronUp, Copy } from 'lucide-react'

const rows = [
  { id: '1', payment: 'Credit/Debit Card' as const, paymentClass: 'bg-sky-50 text-sky-800 border-sky-200' },
  { id: '2', payment: 'Cash' as const, paymentClass: 'bg-violet-50 text-violet-800 border-violet-200' },
  { id: '3', payment: 'Mobile Banking' as const, paymentClass: 'bg-sky-50 text-sky-800 border-sky-200' },
  { id: '4', payment: 'Credit/Debit Card' as const, paymentClass: 'bg-sky-50 text-sky-800 border-sky-200' },
  { id: '5', payment: 'Cash' as const, paymentClass: 'bg-violet-50 text-violet-800 border-violet-200' },
]

function ProductThumb() {
  return <div className="size-14 shrink-0 rounded border border-[rgba(0,0,0,0.08)] bg-[#e8e8ec]" />
}

export function PurchaseHistoryTab() {
  const [openId, setOpenId] = useState<string | null>('1')

  return (
    <div className="space-y-3" data-figma-nodes="212:61129,212:61521">
      {rows.map((row) => {
        const expanded = openId === row.id
        return (
          <div
            key={row.id}
            className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-sm font-semibold text-[#0a0c11]">Product Name, Product Name</p>
              <p className="text-sm font-bold text-[#0a0c11]">THB 500,000</p>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5b616d]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5" />
                Sun, Dec 15, 2025
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" />
                Icon Siam, Bangkok, Thailand
              </span>
              <span className="inline-flex items-center gap-1">
                <Package className="size-3.5" />
                2 Items
              </span>
              <span className="inline-flex items-center gap-1">
                <Shirt className="size-3.5" />
                M, L
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${row.paymentClass}`}>
                  {row.payment}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] px-2 py-0.5 text-[10px] font-semibold text-[#0a0c11]">
                  <span className="flex size-4 items-center justify-center rounded-full bg-[#6f61ff] text-[7px] text-white">
                    JL
                  </span>
                  Client Advisor: Jennifer Lee
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenId((v) => (v === row.id ? null : row.id))}
                className="inline-flex items-center gap-1 rounded-md border border-[rgba(0,0,0,0.06)] bg-white px-2 py-1 text-xs font-semibold"
              >
                {expanded ? 'Hide Detail' : 'View Detail'}
                {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              </button>
            </div>

            {expanded && (
              <div className="mt-4 border-t border-[rgba(0,0,0,0.06)] pt-4">
                <p className="mb-2 text-xs font-semibold text-[#0a0c11]">Product Details</p>
                <div className="space-y-3">
                  <ProductLine />
                  <ProductLine />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5b616d]">
                  <span className="inline-flex items-center gap-1">
                    Transaction ID: GC-0000-0000-1234-5678
                    <button type="button" className="text-[#5548d8]" aria-label="Copy">
                      <Copy className="size-3.5" />
                    </button>
                  </span>
                  <span>Processed by: Jennifer Lee</span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[rgba(0,0,0,0.06)] pt-2">
                  <span className="text-sm text-[#5b616d]">Total Amount</span>
                  <span className="text-lg font-bold text-[#0a0c11]">THB 500,000</span>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function ProductLine() {
  return (
    <div className="flex gap-3">
      <ProductThumb />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#0a0c11]">Product Name</p>
        <p className="text-xs text-[#5b616d]">SKU: CS-2940-2958</p>
        <p className="text-xs text-[#0a0c11]">Ready to wear · Size M · Color Blue</p>
      </div>
      <p className="shrink-0 text-sm font-semibold text-[#0a0c11]">THB 250,000</p>
    </div>
  )
}
