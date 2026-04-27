import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Calendar, Clock, Check, Plus } from 'lucide-react'
import { AppShell } from './layout/AppShell'
import { AppointmentModal } from './clientDetail/AppointmentModal'
import { CreateTaskModal } from './taskManagement/CreateTaskModal'

export type TaskTab = 'today' | 'tomorrow' | 'upcoming' | 'overdue' | 'completed'

const tabCounts: Record<TaskTab, number> = {
  today: 4,
  tomorrow: 3,
  upcoming: 4,
  overdue: 9,
  completed: 21,
}

const tabLabels: { id: TaskTab; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'completed', label: 'Completed' },
]

type TaskRow = {
  id: string
  title: string
  description: string
  time: string
  date: string
  completed: boolean
}

const baseTask: Omit<TaskRow, 'id' | 'completed'> = {
  title: 'Birthday Reminder - Customer Name',
  description: 'Send birthday wishes and exclusive offer',
  time: '02:00 PM',
  date: '23/12/2025',
}

function tasksForTab(tab: TaskTab): TaskRow[] {
  if (tab === 'completed') {
    return Array.from({ length: 6 }, (_, i) => ({
      id: `c-${i}`,
      ...baseTask,
      completed: true,
    }))
  }
  if (tab === 'today') {
    return [
      { id: '1', ...baseTask, completed: false },
      { id: '2', ...baseTask, completed: false },
      { id: '3', ...baseTask, completed: false },
      { id: '4', ...baseTask, completed: true },
    ]
  }
  return Array.from({ length: tabCounts[tab] > 4 ? 4 : tabCounts[tab] }, (_, i) => ({
    id: `${tab}-${i}`,
    ...baseTask,
    completed: tab === 'overdue' ? false : i % 4 === 3,
  }))
}

export function TaskManagementPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = (searchParams.get('tab') as TaskTab) || 'today'
  const validTab: TaskTab = tabLabels.some((t) => t.id === tab) ? tab : 'today'

  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)

  const list = useMemo(() => tasksForTab(validTab), [validTab])

  const setTab = (id: TaskTab) => {
    const next = new URLSearchParams(searchParams)
    next.set('tab', id)
    setSearchParams(next, { replace: true })
  }

  const isCompletedView = validTab === 'completed'

  return (
    <AppShell activeNav="tasks">
      <div
        className="min-h-0 space-y-6 px-4 pb-10 pt-4 md:px-6 md:pt-6"
        data-figma-nodes="612:44963,612:44981,612:45067"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-lg font-semibold leading-6 text-[#0a0c11]">Task Management</h1>
            <p className="mt-1 text-sm text-[#5b616d]">Manage your daily activities and follow-ups.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAppointmentOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.06)] bg-white px-3 text-xs font-semibold text-[#0a0c11] shadow-sm"
            >
              <Calendar className="size-4" />
              New Appointment
            </button>
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] px-3 text-xs font-semibold text-white shadow-sm"
            >
              <Plus className="size-4" />
              Create Task
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border-b border-[rgba(0,0,0,0.08)]">
          <div className="flex min-w-max gap-1 pb-0">
            {tabLabels.map(({ id, label }) => {
              const active = validTab === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`relative flex items-center gap-1.5 whitespace-nowrap border-b-2 px-2 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'border-[#0a0c11] text-[#0a0c11]'
                      : 'border-transparent text-[#5b616d] hover:text-[#0a0c11]'
                  }`}
                >
                  {label}
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                      active ? 'bg-[#f2f2f4] text-[#0a0c11]' : 'bg-[#f2f2f4] text-[#5b616d]'
                    }`}
                  >
                    {tabCounts[id]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <ul className="space-y-3">
          {list.map((task) => {
            const doneStyle = task.completed
            return (
            <li
              key={task.id}
              className="flex flex-col gap-3 rounded-2xl border border-[rgba(0,0,0,0.12)] bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 gap-3">
                <button
                  type="button"
                  className="mt-0.5 flex size-5 shrink-0 items-center justify-center"
                  aria-label={task.completed ? 'Completed' : 'Mark complete'}
                >
                  {task.completed ? (
                    <span
                      className={`flex size-[18px] items-center justify-center rounded text-white ${
                        isCompletedView ? 'bg-[#3b7dd6]' : 'bg-[#6f61ff]'
                      }`}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                  ) : (
                    <span className="size-[18px] rounded border-2 border-[rgba(0,0,0,0.12)] bg-white shadow-sm" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-semibold ${
                        isCompletedView
                          ? 'border border-sky-200 bg-sky-100 text-sky-800'
                          : 'border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.1)] text-[#5548d8]'
                      }`}
                    >
                      Birthday
                    </span>
                    <span className="text-[#8c929c]">• Auto-generated</span>
                  </div>
                  <p
                    className={`text-sm font-semibold text-[#0a0c11] ${
                      doneStyle ? 'line-through' : ''
                    } ${doneStyle ? 'text-[#5b616d]' : ''}`}
                  >
                    {task.title}
                  </p>
                  <p
                    className={`text-sm text-[#5b616d] ${doneStyle ? 'line-through' : ''}`}
                  >
                    {task.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#5b616d]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {task.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="size-3.5" />
                      {task.date}
                    </span>
                  </div>
                </div>
              </div>
              <div className="shrink-0 pl-8 sm:pl-0">
                <button
                  type="button"
                  className="inline-flex h-7 items-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-xs font-semibold text-[#0a0c11] shadow-sm"
                >
                  View Detail
                </button>
              </div>
            </li>
            )
          })}
        </ul>
      </div>

      <AppointmentModal open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
      <CreateTaskModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </AppShell>
  )
}
