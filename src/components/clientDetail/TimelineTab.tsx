import { Calendar, Store, Phone, Mail, MapPin, Package, Filter, ChevronDown, Clock } from 'lucide-react'

type Ev = {
  title: string
  body: string
  status: 'Opened' | 'Completed'
  stClass: string
  icon: typeof Calendar
  iconBg: string
  time: string
  location?: string
  channel?: string
  items?: string
  amount?: string
  images?: number
}

const events: Ev[] = [
  {
    title: 'Scheduled Appointment',
    body: 'Private styling session booked.',
    status: 'Opened',
    stClass: 'bg-[rgba(111,97,255,0.12)] text-[#5548d8]',
    icon: Calendar,
    iconBg: 'bg-amber-100 text-amber-700',
    time: '24/11/2025 at 02:00 PM',
    location: 'Icon Siam, Bangkok',
  },
  {
    title: 'In-Store Product Trial',
    body: 'Tried on fall collection items.',
    status: 'Completed',
    stClass: 'bg-sky-100 text-sky-800',
    icon: Store,
    iconBg: 'bg-sky-100 text-sky-700',
    time: '24/11/2025 at 02:00 PM',
    location: 'Icon Siam, Bangkok',
    images: 2,
  },
  {
    title: 'Follow-up on recent purchase Armani Suit',
    body: 'Follow up with client about satisfaction.',
    status: 'Opened',
    stClass: 'bg-[rgba(111,97,255,0.12)] text-[#5548d8]',
    icon: Phone,
    iconBg: 'bg-emerald-100 text-emerald-700',
    time: '24/11/2025 at 02:00 PM',
    channel: 'Phone call',
  },
  {
    title: 'Purchased Armani Suit',
    body: 'Complete purchase at Icon Siam.',
    status: 'Completed',
    stClass: 'bg-[rgba(111,97,255,0.2)] text-[#5548d8]',
    icon: Mail,
    iconBg: 'bg-violet-100 text-violet-700',
    time: '24/11/2025 at 02:00 PM',
    location: 'Icon Siam, Bangkok',
    items: '2 Items',
    amount: 'THB 250,000',
    images: 2,
  },
]

export function TimelineTab() {
  return (
    <div data-figma-nodes="187:15149">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#0a0c11]">Client Timeline</h2>
          <p className="text-sm text-[#5b616d]">Check the client timeline and activities.</p>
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

      <div className="relative pl-6">
        <div className="absolute bottom-0 left-[11px] top-0 w-px bg-[#d0d0d4]" />
        <ul className="space-y-4">
          {events.map((ev) => {
            const Ic = ev.icon
            return (
              <li key={ev.title} className="relative">
                <div
                  className={`absolute -left-6 flex size-6 items-center justify-center rounded-full border border-white shadow ${ev.iconBg}`}
                >
                  <Ic className="size-3.5" />
                </div>
                <div className="rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm">
                  <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0a0c11]">{ev.title}</h3>
                    <span className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${ev.stClass}`}>
                      {ev.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#5b616d]">{ev.body}</p>
                  {ev.images ? (
                    <div className="mt-2 flex gap-2">
                      <div className="size-12 rounded border border-[rgba(0,0,0,0.08)] bg-[#e8e8ec]" />
                      <div className="size-12 rounded border border-[rgba(0,0,0,0.08)] bg-[#e8e8ec]" />
                    </div>
                  ) : null}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5b616d]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="flex size-4 items-center justify-center rounded-full bg-[#6f61ff] text-[8px] font-bold text-white">
                        JL
                      </span>
                      Client Advisor: Jennifer Lee
                    </span>
                    {ev.location ? (
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="size-3" />
                        {ev.location}
                      </span>
                    ) : null}
                    {ev.channel ? (
                      <span className="inline-flex items-center gap-0.5">
                        <Phone className="size-3" />
                        {ev.channel}
                      </span>
                    ) : null}
                    {ev.items && ev.amount ? (
                      <>
                        <span className="inline-flex items-center gap-0.5">
                          <Package className="size-3" />
                          {ev.items}
                        </span>
                        <span className="font-semibold text-[#0a0c11]">{ev.amount}</span>
                      </>
                    ) : null}
                    <span className="inline-flex w-full items-center gap-0.5 sm:w-auto">
                      <Clock className="size-3" />
                      {ev.time}
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
