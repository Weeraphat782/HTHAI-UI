import { MapPin, Pencil, Trash2 } from 'lucide-react'

type ApptStatus = 'Pending' | 'Completed' | 'Confirmed' | 'Cancelled'

type Appt = {
  id: string
  time: string
  title: string
  description: string
  place: string
  status: ApptStatus
}

const GROUPS: { dateLabel: string; items: Appt[] }[] = [
  {
    dateLabel: 'Jan 17, 2026 (Friday)',
    items: [
      {
        id: '1',
        time: '10:00 - 10:15',
        title: '1:1 Call',
        description: 'Discuss the latest collection',
        place: "Client's home",
        status: 'Pending',
      },
    ],
  },
  {
    dateLabel: 'Jan 20, 2026 (Monday)',
    items: [
      {
        id: '2',
        time: '10:00 - 10:15',
        title: '1:1 Call',
        description: "Meet client at the shop for fitting",
        place: "Client's home",
        status: 'Completed',
      },
    ],
  },
  {
    dateLabel: 'Jan 22, 2026 (Wednesday)',
    items: [
      {
        id: '3',
        time: '10:00 - 10:15',
        title: '1:1 Call',
        description: "Meet client at the shop for fitting",
        place: "Client's home",
        status: 'Confirmed',
      },
    ],
  },
  {
    dateLabel: 'Jan 30, 2026 (Friday)',
    items: [
      {
        id: '4',
        time: '10:00 - 10:15',
        title: '1:1 Call',
        description: "Meet client at the shop for fitting",
        place: "Client's home",
        status: 'Cancelled',
      },
    ],
  },
]

function statusClass(s: ApptStatus) {
  switch (s) {
    case 'Pending':
      return 'bg-[#fff3e0] text-[#c25700] border border-[rgba(194,87,0,0.2)]'
    case 'Completed':
      return 'bg-[#e3f6e2] text-[#0a0c11] border border-[rgba(51,135,50,0.2)]'
    case 'Confirmed':
      return 'bg-[#e3ecff] text-[#0a0c11] border border-[rgba(66,100,200,0.2)]'
    case 'Cancelled':
      return 'bg-[#ffe8e5] text-[#b42318] border border-[rgba(180,35,24,0.2)]'
    default:
      return 'bg-[#f2f2f4] text-[#0a0c11]'
  }
}

function timeClass(s: ApptStatus) {
  switch (s) {
    case 'Pending':
      return 'text-[#c25700]'
    case 'Completed':
      return 'text-[#338732]'
    case 'Confirmed':
      return 'text-[#4264c8]'
    case 'Cancelled':
      return 'text-[#df2917]'
    default:
      return 'text-[#5b616d]'
  }
}

export function AppointmentScheduleTab() {
  return (
    <div className="space-y-6" data-figma-nodes="266:35513">
      {GROUPS.map((g) => (
        <section key={g.dateLabel}>
          <h2 className="mb-3 text-sm font-semibold text-[#0a0c11]">{g.dateLabel}</h2>
          <div className="space-y-3">
            {g.items.map((a) => (
              <div
                key={a.id}
                className="flex flex-col gap-3 rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white p-4 shadow-sm sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-semibold ${timeClass(a.status)}`}>
                    {a.time}
                    <span className="mx-1 text-[#c4c4c4]">|</span>
                    {a.title}
                  </p>
                  <p className="mt-1 text-sm text-[#5b616d]">{a.description}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#5b616d]">
                    <MapPin className="size-4 shrink-0 text-[#6f61ff]" />
                    {a.place}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${statusClass(
                      a.status,
                    )}`}
                  >
                    {a.status}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="inline-flex size-8 items-center justify-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#0a0c11] shadow-sm"
                      aria-label="Edit appointment"
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      className="inline-flex size-8 items-center justify-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#df2917] shadow-sm"
                      aria-label="Delete appointment"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
