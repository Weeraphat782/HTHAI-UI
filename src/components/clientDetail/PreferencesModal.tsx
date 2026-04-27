import { X, CornerDownLeft, Check } from 'lucide-react'

const filledCategories = 'Ready to wear, Accessories, Perfume, Suit'
const filledTags = ['VIP', 'Suits Enthusiast', 'Suits Enthusiast', 'High Potential Customer']
const filledNotes =
  'Prefers classic styles with modern touches. Birthday: March 15. Interested in sustainable fashion. Regular customer at Icon Siam branch. Appreciates personal styling sessions.'

export function PreferencesModal({
  open,
  onClose,
  variant,
}: {
  open: boolean
  onClose: () => void
  variant: 'empty' | 'filled'
}) {
  if (!open) return null
  const filled = variant === 'filled'

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[rgba(10,12,17,0.45)] p-4 pt-10 backdrop-blur-[2px] md:items-center md:pt-4">
      <button type="button" className="fixed inset-0 z-0 cursor-default" aria-label="Close" onClick={onClose} />
      <div
        className="relative z-10 w-full max-w-[650px] rounded-3xl border border-[rgba(0,0,0,0.03)] bg-white shadow-[0px_56px_56px_-28px_rgba(0,0,0,0.12)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pref-modal-title"
      >
        <div className="relative border-b border-[rgba(0,0,0,0.03)] px-5 pb-6 pt-8">
          <h2 id="pref-modal-title" className="text-lg font-semibold text-[#0a0c11]">
            Client Preferences &amp; Notes
          </h2>
          <p className="mt-2 text-[13px] text-[#5b616d]">Record your client&apos;s interests to better understand them</p>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] text-[#5b616d] shadow-sm"
            aria-label="Close"
          >
            <X className="size-[18px]" />
          </button>
        </div>

        <div className="max-h-[min(55vh,480px)] space-y-4 overflow-y-auto px-5 py-4">
          <div>
            <label className="mb-1 flex gap-1 text-sm font-semibold text-[#5b616d]">
              Interested Categories <span className="text-[#df2917]">*</span>
            </label>
            <div className="flex h-10 w-full items-center justify-between rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3">
              <span className={filled ? 'text-[13px] text-[#0a0c11]' : 'text-[14px] text-[#8c929c]'}>
                {filled ? filledCategories : 'Select categories'}
              </span>
              <span className="text-[#5b616d]">▾</span>
            </div>
          </div>

          <div>
            <label className="mb-2 flex gap-1 text-sm font-semibold text-[#5b616d]">
              Communication Preference <span className="text-[#df2917]">*</span>
            </label>
            <div className="flex flex-col gap-2">
              {['Email', 'Phone', 'SMS'].map((ch) => (
                <label key={ch} className="flex items-start gap-2">
                  <span
                    className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded border-2 ${
                      filled
                        ? ch !== 'SMS'
                          ? 'border-[#6f61ff] bg-[#6f61ff]'
                          : 'border-[rgba(0,0,0,0.09)] bg-gradient-to-b from-[#f2f2f4] to-white'
                        : 'border-[rgba(0,0,0,0.09)] bg-gradient-to-b from-[#f2f2f4] to-white'
                    }`}
                  >
                    {filled && ch !== 'SMS' && <Check className="size-3 text-white" strokeWidth={3} />}
                  </span>
                  <span className="text-[13px] text-[#5b616d]">{ch}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 flex gap-1 text-sm font-semibold text-[#5b616d]">
              Preferences &amp; Tags <span className="text-[#df2917]">*</span>
            </label>
            {filled ? (
              <div className="min-h-10 flex flex-wrap items-center gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2 py-2">
                {filledTags.map((t, i) => (
                  <span
                    key={`${t}-${i}`}
                    className="inline-flex items-center gap-1 rounded-md border border-[rgba(0,0,0,0.08)] bg-white px-2 py-0.5 text-xs font-medium text-[#0a0c11]"
                  >
                    {t}
                    <X className="size-3 text-[#8c929c]" />
                  </span>
                ))}
                <span className="ml-1 inline-flex items-center gap-1 text-[13px] text-[#8c929c]">
                  Type and enter
                  <CornerDownLeft className="size-3.5" />
                </span>
              </div>
            ) : (
              <>
                <div className="flex h-10 items-center gap-1 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3">
                  <span className="text-[13px] text-[#8c929c]">Type and enter</span>
                  <CornerDownLeft className="size-4 text-[#8c929c]" />
                </div>
                <p className="mt-1 text-[13px] text-[#5b616d]">Type and enter to add tags</p>
              </>
            )}
          </div>

          <div>
            <label className="mb-1 text-sm font-semibold text-[#5b616d]">Notes</label>
            <div className="min-h-24 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-3 py-2">
              <p className={filled ? 'text-[14px] text-[#0a0c11]' : 'text-[14px] text-[#8c929c]'}>
                {filled ? filledNotes : 'Add any additional details or notes...'}
              </p>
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
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
