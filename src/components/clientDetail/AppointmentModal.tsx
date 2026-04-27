import { X, User, ChevronDown, Calendar, Clock, Users } from 'lucide-react'

export function AppointmentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[rgba(10,12,17,0.45)] p-4 pt-10 backdrop-blur-[2px] md:items-center md:pt-4">
      <button type="button" className="fixed inset-0 z-0 cursor-default" aria-label="Close" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-[650px] rounded-3xl border border-[rgba(0,0,0,0.03)] bg-white shadow-[0px_56px_56px_-28px_rgba(0,0,0,0.12),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="appt-modal-title"
      >
        <div className="relative border-b border-[rgba(0,0,0,0.03)] px-5 pb-6 pt-8 text-center">
          <h2 id="appt-modal-title" className="text-lg font-semibold text-[#0a0c11]">
            Create Appointment
          </h2>
          <p className="mt-2 text-[13px] text-[#5b616d]">
            Schedule a new appointment at your earliest convenience with your client.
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

        <div className="max-h-[min(60vh,560px)] space-y-4 overflow-y-auto px-5 py-4">
          <Field label="Client Name" required icon={<User className="size-[18px] text-[#5b616d]" />} placeholder="Type @ to search client name" />
          <SelectField label="Appointment Type" required placeholder="Select appointment type" />
          <SelectField label="Store Location" required placeholder="Select location" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Due Date" required placeholder="DD/MM/YYY" trail={<Calendar className="size-[18px] text-[#5b616d]" />} />
            <Field label="Due Time" required placeholder="00:00 --" trail={<Clock className="size-[18px] text-[#5b616d]" />} />
          </div>
          <Field
            label="Assign To"
            required
            icon={<Users className="size-[18px] text-[#5b616d]" />}
            placeholder="Type @ to search staff name to assign"
          />
          <div>
            <label className="mb-1 flex gap-1 text-[13px] font-semibold text-[#5b616d]">
              Status <span className="text-[#df2917]">*</span>
            </label>
            <div className="flex h-10 w-full items-center justify-between rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3">
              <span className="text-[13px] text-[#5b616d]">Pending</span>
              <ChevronDown className="size-[18px] text-[#5b616d]" />
            </div>
          </div>
          <div>
            <label className="mb-1 text-[13px] font-semibold text-[#5b616d]">Additional Notes</label>
            <div className="min-h-24 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3 py-2">
              <p className="text-[13px] text-[#8c929c]">Add any additional details about the appointment</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[rgba(0,0,0,0.03)] p-6">
          <button
            type="button"
            onClick={onClose}
            className="h-12 rounded-xl border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[15px] font-semibold text-[#0a0c11] shadow-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            className="h-12 rounded-xl border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] text-[15px] font-semibold text-white shadow-sm"
          >
            Create Appointment
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  required,
  placeholder,
  icon,
  trail,
}: {
  label: string
  required?: boolean
  placeholder: string
  icon?: React.ReactNode
  trail?: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-1 flex gap-1 text-[13px] font-semibold text-[#5b616d]">
        {label} {required && <span className="text-[#df2917]">*</span>}
      </label>
      <div className="flex h-10 w-full items-center gap-2 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3">
        {icon}
        <span className="flex-1 text-[13px] text-[#8c929c]">{placeholder}</span>
        {trail}
      </div>
    </div>
  )
}

function SelectField({ label, required, placeholder }: { label: string; required?: boolean; placeholder: string }) {
  return (
    <div>
      <label className="mb-1 flex gap-1 text-[13px] font-semibold text-[#5b616d]">
        {label} {required && <span className="text-[#df2917]">*</span>}
      </label>
      <div className="flex h-10 w-full items-center justify-between rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3">
        <span className="text-[13px] text-[#8c929c]">{placeholder}</span>
        <ChevronDown className="size-[18px] text-[#5b616d]" />
      </div>
    </div>
  )
}
