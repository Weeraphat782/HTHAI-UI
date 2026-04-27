import type { ReactNode } from 'react'
import { X, ChevronDown, Calendar, Clock, Users } from 'lucide-react'

export function CreateTaskModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[rgba(10,12,17,0.45)] p-4 pt-8 backdrop-blur-[2px] md:items-center md:pt-4">
      <button type="button" className="fixed inset-0 z-0 cursor-default" aria-label="Close" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-[640px] rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white shadow-[0px_32px_64px_-24px_rgba(0,0,0,0.15)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-task-title"
        data-figma-nodes="612:45067"
      >
        <div className="relative border-b border-[rgba(0,0,0,0.06)] px-5 pb-6 pt-8 pr-14">
          <h2 id="create-task-title" className="text-lg font-bold text-[#0a0c11]">
            Create New Task
          </h2>
          <p className="mt-1 text-sm text-[#5b616d]">
            Create a new task to manage your daily activities and follow-ups.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#5b616d] shadow-sm"
            aria-label="Close"
          >
            <X className="size-[18px]" />
          </button>
        </div>

        <div className="max-h-[min(65vh,560px)] space-y-4 overflow-y-auto px-5 py-4">
          <LabeledInput label="Task Title" required name="title" placeholder="Enter task title" />
          <LabeledInput label="Task Description" required name="description" placeholder="Enter description" />
          <LabeledInput
            label="Customer Name"
            required
            name="customer"
            placeholder="Type @ to enter customer name"
            iconLeft={<Users className="size-[18px] shrink-0 text-[#5b616d]" />}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              id="task-type"
              label="Task Type"
              required
              placeholder="Select task type"
              options={['Follow-up', 'Birthday', 'Client call', 'Other']}
            />
            <SelectField
              id="priority"
              label="Priority"
              placeholder="Select priority"
              options={['High', 'Medium', 'Low']}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <LabeledInput
              label="Due Date"
              required
              name="dueDate"
              placeholder="DD/MM/YYYY"
              trail={<Calendar className="size-[18px] shrink-0 text-[#5b616d]" />}
            />
            <LabeledInput
              label="Due Time"
              required
              name="dueTime"
              placeholder="00:00 --"
              trail={<Clock className="size-[18px] shrink-0 text-[#5b616d]" />}
            />
          </div>
          <LabeledInput
            label="Assign To"
            required
            name="assign"
            placeholder="Type @ to assign"
            iconLeft={<Users className="size-[18px] shrink-0 text-[#5b616d]" />}
          />
          <div>
            <label className="mb-1 text-sm font-semibold text-[#5b616d]">Additional Notes</label>
            <textarea
              name="notes"
              rows={4}
              placeholder="Add any additional details or notes..."
              className="w-full resize-y rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[rgba(0,0,0,0.06)] p-5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] text-sm font-semibold text-[#0a0c11] shadow-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] text-sm font-semibold text-white shadow-sm"
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  )
}

function LabeledInput({
  label,
  required,
  name,
  placeholder,
  iconLeft,
  trail,
}: {
  label: string
  required?: boolean
  name: string
  placeholder: string
  iconLeft?: ReactNode
  trail?: ReactNode
}) {
  return (
    <div>
      <label className="mb-1 flex gap-0.5 text-sm font-semibold text-[#5b616d]" htmlFor={name}>
        {label}
        {required && <span className="text-[#df2917]">*</span>}
      </label>
      <div className="flex h-10 w-full items-center gap-2 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3">
        {iconLeft}
        <input
          id={name}
          name={name}
          type="text"
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent text-sm text-[#0a0c11] placeholder:text-[#8c929c] outline-none"
        />
        {trail}
      </div>
    </div>
  )
}

function SelectField({
  id,
  label,
  required,
  placeholder,
  options,
}: {
  id: string
  label: string
  required?: boolean
  placeholder: string
  options: string[]
}) {
  return (
    <div>
      <label className="mb-1 flex gap-0.5 text-sm font-semibold text-[#5b616d]" htmlFor={id}>
        {label}
        {required && <span className="text-[#df2917]">*</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          className="h-10 w-full appearance-none rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] pl-3 pr-9 text-sm text-[#0a0c11] outline-none"
          defaultValue=""
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o.toLowerCase().replace(/\s+/g, '-')}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-[18px] -translate-y-1/2 text-[#5b616d]" />
      </div>
    </div>
  )
}
