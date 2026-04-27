import { useMemo, useState } from 'react'
import { useMatch, useNavigate } from 'react-router-dom'
import {
  Copy,
  Gift,
  Heart,
  MessageCircle,
  Megaphone,
  Sparkles,
  X,
} from 'lucide-react'
import { AppShell } from './layout/AppShell'

type FilterTab = 'all' | 'birthday' | 'thank-you' | 'follow-up' | 'marketing'

type TemplateCategory = Exclude<FilterTab, 'all'>

const templatesList: {
  id: string
  title: string
  category: TemplateCategory
  typeLabel: string
  createdBy: 'System' | 'User'
  lastModified: string
  icon: typeof Gift
}[] = [
  {
    id: 'birthday-greeting',
    title: 'Birthday Greeting - Personal',
    category: 'birthday',
    typeLabel: 'Birthday',
    createdBy: 'System',
    lastModified: '24/12/2025 · 10:00',
    icon: Gift,
  },
  {
    id: 'thank-you-line',
    title: 'Thank You - Line (Personal)',
    category: 'thank-you',
    typeLabel: 'Thank you',
    createdBy: 'System',
    lastModified: '22/12/2025 · 14:20',
    icon: MessageCircle,
  },
  {
    id: 'thank-you-campaign',
    title: 'Thank You Message - After Purchasing',
    category: 'thank-you',
    typeLabel: 'Thank you',
    createdBy: 'User',
    lastModified: '20/12/2025 · 09:15',
    icon: Heart,
  },
  {
    id: 'follow-up-appointment',
    title: 'Follow-up - Appointment',
    category: 'follow-up',
    typeLabel: 'Follow-up',
    createdBy: 'System',
    lastModified: '18/12/2025 · 11:00',
    icon: Sparkles,
  },
  {
    id: 'follow-up-product',
    title: 'Follow-up - Product Interested',
    category: 'follow-up',
    typeLabel: 'Follow-up',
    createdBy: 'User',
    lastModified: '16/12/2025 · 16:40',
    icon: Sparkles,
  },
  {
    id: 'marketing-preview',
    title: 'New Collection Preview Invitation',
    category: 'marketing',
    typeLabel: 'Marketing',
    createdBy: 'System',
    lastModified: '10/12/2025 · 08:30',
    icon: Megaphone,
  },
]

type ManageModalKey =
  | 'birthday-greeting'
  | 'thank-you-line'
  | 'thank-you-campaign'
  | 'follow-up-appointment'
  | 'follow-up-product'
  | 'marketing-preview'

type ManageModalConfig = {
  pageTitle: string
  nameLine: string
  createdByLine: string
  subject: string
  message: string
  /** When true, show static approval notice with check; when false+optional show checkbox in create */
  systemApprovalNotice: boolean
  variables: string[]
}

const manageConfigs: Record<ManageModalKey, ManageModalConfig> = {
  'birthday-greeting': {
    pageTitle: 'Manage Template',
    nameLine: 'Birthday Greeting - Personal',
    createdByLine: 'Created by: System',
    subject: 'Happy Birthday, {{first_name}}! 🎉',
    message: `Dear {{first_name}},

Wishing you a wonderful birthday! We hope your day is filled with joy and celebration.

As a small gift from us, enjoy an exclusive 15% off your next in-store or online purchase today only — because you deserve it.

With warm regards,
[Brand name] team`,
    systemApprovalNotice: true,
    variables: ['{{first_name}}', '{{age}}', '{{birthday_tier_voucher}}'],
  },
  'thank-you-line': {
    pageTitle: 'Manage Template',
    nameLine: 'Thank You - Line (Personal)',
    createdByLine: 'Created by: System',
    subject: 'Thank you, {{first_name}} — a little gift from us',
    message: `Hi {{first_name}},

We truly appreciate you shopping with us. It means a lot to have you with [Brand name].

To say thank you, we’ve left a small surprise for you on LINE. Tap below to see your gift.

Warmly,
[Brand name] team`,
    systemApprovalNotice: true,
    variables: [
      '{{first_name}}',
      '{{last_name}}',
      '{{phone_number}}',
      '{{spending_amount}}',
      '{{total_reward_points}}',
    ],
  },
  'thank-you-campaign': {
    pageTitle: 'Manage Template',
    nameLine: 'Thank You - Marketing Campaign',
    createdByLine: 'Created by: User (Campaign)',
    subject: 'Thank you for your purchase, {{first_name}}!',
    message: `Hi {{first_name}},

Thanks again for your recent order — we’re so glad you chose [Brand name].

We’d love to see how you style your new pieces! Share a photo and tag us for a chance to be featured. Plus, you’ll get early access to our next private sale.

Best,
[Brand name] team`,
    systemApprovalNotice: true,
    variables: [
      '{{first_name}}',
      '{{order_id}}',
      '{{product_names}}',
      '{{campaign_name}}',
    ],
  },
  'follow-up-appointment': {
    pageTitle: 'Manage Template',
    nameLine: 'Follow-up - Appointment',
    createdByLine: 'Created by: System',
    subject: 'We’d love to see you again, {{first_name}}',
    message: `Hi {{first_name}},

It was great to see you on {{appointment_date}}. We hope the session was everything you were looking for.

If you have any follow-up questions or would like to book your next visit, just reply to this message.

See you soon,
[Brand name] team`,
    systemApprovalNotice: true,
    variables: [
      '{{first_name}}',
      '{{appointment_date}}',
      '{{advisor_name}}',
      '{{store_location}}',
    ],
  },
  'follow-up-product': {
    pageTitle: 'Manage Template',
    nameLine: 'Follow-up - Product Interested',
    createdByLine: 'Created by: User',
    subject: 'Still thinking about {{product_name}}?',
    message: `Hi {{first_name}},

You recently showed interest in {{product_name}}. It’s in stock in your size at {{store_name}} — we can set it aside for 48 hours if you’d like to try it on.

Let us know how we can help.

Best,
[Brand name] team`,
    systemApprovalNotice: true,
    variables: [
      '{{first_name}}',
      '{{product_name}}',
      '{{store_name}}',
      '{{reservation_link}}',
    ],
  },
  'marketing-preview': {
    pageTitle: 'Manage Template',
    nameLine: 'New Collection Preview Invitation',
    createdByLine: 'Created by: System (Marketing)',
    subject: 'You’re invited: first look at the new collection, {{first_name}}',
    message: `Hi {{first_name}},

We’re giving our best clients a private preview of the new line before the public drop.

{{event_date}} at {{location}} — limited spots. RSVP with our team to secure yours.

We hope to see you there,
[Brand name] team`,
    systemApprovalNotice: true,
    variables: [
      '{{first_name}}',
      '{{event_date}}',
      '{{location}}',
      '{{rsvp_link}}',
    ],
  },
}

const tabConfig: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All Templates' },
  { key: 'birthday', label: 'Birthday' },
  { key: 'thank-you', label: 'Thank You' },
  { key: 'follow-up', label: 'Follow-up' },
  { key: 'marketing', label: 'Marketing' },
]

function useTabCounts() {
  return useMemo(() => {
    const counts: Record<FilterTab, number> = {
      all: templatesList.length,
      birthday: 0,
      'thank-you': 0,
      'follow-up': 0,
      marketing: 0,
    }
    for (const t of templatesList) {
      counts[t.category] += 1
    }
    return counts
  }, [])
}

export function TemplateManagementPage() {
  const navigate = useNavigate()
  const createMatch = useMatch({ path: '/template-management/create', end: true })
  const manageMatch = useMatch({ path: '/template-management/manage/:templateId', end: true })
  const [filter, setFilter] = useState<FilterTab>('all')
  const [createApproval, setCreateApproval] = useState(false)
  const tabCounts = useTabCounts()

  const isCreate = Boolean(createMatch)
  const manageId = manageMatch?.params.templateId
  const isManage = Boolean(manageId && manageId in manageConfigs)
  const config = isManage && manageId ? manageConfigs[manageId as ManageModalKey] : null
  const showModal = isCreate || Boolean(manageMatch)

  const closeModal = () => {
    navigate('/template-management', { replace: true })
  }

  const filtered = useMemo(() => {
    if (filter === 'all') return templatesList
    return templatesList.filter((t) => t.category === filter)
  }, [filter])

  return (
    <AppShell activeNav="templates">
      <div className="min-h-0 p-4 pb-8 md:p-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0a0c11]">Template management</h1>
              <p className="mt-1 text-sm text-[#5b616d]">Create, review, and request edits for your communication templates</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/template-management/create')}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#6f61ff] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5d52e0] focus:outline-none focus:ring-2 focus:ring-[#6f61ff] focus:ring-offset-2"
            >
              + Create Template
            </button>
          </div>

          <div className="mb-4 flex flex-wrap gap-1 border-b border-[rgba(0,0,0,0.08)]">
            {tabConfig.map((tab) => {
              const count = tab.key === 'all' ? tabCounts.all : tabCounts[tab.key]
              const label = tab.key === 'all' ? `${tab.label} (${count})` : `${tab.label} (${count})`
              const active = filter === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`border-b-2 px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? 'border-[#6f61ff] text-[#5548d8]'
                      : 'border-transparent text-[#5b616d] hover:text-[#0a0c11]'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <ul className="flex flex-col gap-3">
            {filtered.map((t) => {
              const Icon = t.icon
              return (
                <li
                  key={t.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[rgba(0,0,0,0.06)] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 flex-1 gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[rgba(0,0,0,0.06)] bg-[#f2f2f4] text-[#5548d8]">
                      <Icon className="size-6" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-[#0a0c11]">{t.title}</p>
                      <p className="mt-0.5 text-xs text-[#8c929c]">Created by: {t.createdBy} · Last modified: {t.lastModified}</p>
                      <span className="mt-2 inline-block rounded-md border border-[rgba(111,97,255,0.2)] bg-[rgba(111,97,255,0.08)] px-2 py-0.5 text-xs font-medium text-[#5548d8]">
                        {t.typeLabel}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 sm:pl-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/template-management/manage/${t.id}`)}
                      className="w-full min-w-[120px] rounded-lg border border-[rgba(0,0,0,0.1)] bg-white px-4 py-2 text-sm font-semibold text-[#0a0c11] transition hover:bg-[#f9f9fa] sm:w-auto"
                    >
                      View Template
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[rgba(10,12,17,0.45)] p-4 pt-8 pb-10 backdrop-blur-[2px] md:items-center md:pt-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[rgba(0,0,0,0.08)] bg-white shadow-[0_24px_64px_rgba(10,12,17,0.12)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#5b616d] transition hover:bg-[#f2f2f4] hover:text-[#0a0c11]"
              aria-label="Close"
            >
              <X className="size-5" />
            </button>

            {isCreate && (
              <>
                <div className="border-b border-[rgba(0,0,0,0.06)] px-6 py-5 pr-14">
                  <h2 id="template-modal-title" className="text-lg font-bold text-[#0a0c11]">
                    Create Template
                  </h2>
                  <p className="mt-0.5 text-sm text-[#5b616d]">Created by: Client Advisor Name</p>
                </div>
                <div className="max-h-[min(70vh,720px)] space-y-4 overflow-y-auto px-6 py-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0a0c11]">
                      Template name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Re-engagement - Win back"
                      className="h-10 w-full rounded-lg border border-[rgba(0,0,0,0.1)] bg-white px-3 text-sm text-[#0a0c11] placeholder:text-[#8c929c] focus:border-[#6f61ff] focus:outline-none focus:ring-1 focus:ring-[#6f61ff]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#0a0c11]">
                      Channel <span className="text-red-500">*</span>
                    </label>
                    <select
                      className="h-10 w-full rounded-lg border border-[rgba(0,0,0,0.1)] bg-white px-3 text-sm text-[#0a0c11] focus:border-[#6f61ff] focus:outline-none focus:ring-1 focus:ring-[#6f61ff]"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select channel
                      </option>
                      <option value="line">LINE</option>
                      <option value="email">Email</option>
                      <option value="sms">SMS</option>
                    </select>
                  </div>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label className="text-sm font-medium text-[#0a0c11]">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5548d8] hover:underline"
                      >
                        <Copy className="size-3.5" />
                        Copy
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Short subject for this template"
                      className="h-10 w-full rounded-lg border border-[rgba(0,0,0,0.1)] bg-white px-3 text-sm text-[#0a0c11] placeholder:text-[#8c929c] focus:border-[#6f61ff] focus:outline-none focus:ring-1 focus:ring-[#6f61ff]"
                    />
                  </div>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label className="text-sm font-medium text-[#0a0c11]">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5548d8] hover:underline"
                      >
                        <Copy className="size-3.5" />
                        Copy
                      </button>
                    </div>
                    <textarea
                      rows={8}
                      placeholder="Write the message. Use {{variable}} for personalization."
                      className="w-full rounded-lg border border-[rgba(0,0,0,0.1)] bg-white px-3 py-2.5 text-sm text-[#0a0c11] placeholder:text-[#8c929c] focus:border-[#6f61ff] focus:outline-none focus:ring-1 focus:ring-[#6f61ff]"
                    />
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-[#0a0c11]">Available variables</p>
                    <div className="flex flex-wrap gap-2">
                      {['{{first_name}}', '{{last_name}}', '{{phone}}', '{{tier}}', '{{last_order_date}}'].map((v) => (
                        <code
                          key={v}
                          className="rounded-md border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] px-2 py-1 text-xs text-[#0a0c11]"
                        >
                          {v}
                        </code>
                      ))}
                    </div>
                  </div>
                  <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-[rgba(0,0,0,0.08)] p-3">
                    <input
                      type="checkbox"
                      className="mt-0.5 size-4 rounded border-[#c5c7cc] text-[#6f61ff] focus:ring-[#6f61ff]"
                      checked={createApproval}
                      onChange={(e) => setCreateApproval(e.target.checked)}
                    />
                    <span className="text-sm text-[#5b616d]">
                      I understand that editing content requires approval from the administrator and the client advisor lead.{' '}
                      <span className="text-red-500">*</span>
                    </span>
                  </label>
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-[rgba(0,0,0,0.06)] px-6 py-4 sm:flex-row sm:justify-end sm:gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="h-10 rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 text-sm font-semibold text-[#0a0c11] hover:bg-[#f9f9fa]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="h-10 rounded-lg bg-[#6f61ff] px-4 text-sm font-semibold text-white hover:bg-[#5d52e0] disabled:opacity-50"
                    disabled={!createApproval}
                  >
                    Create template
                  </button>
                </div>
              </>
            )}

            {isManage && config && (
              <>
                <div className="border-b border-[rgba(0,0,0,0.06)] px-6 py-5 pr-14">
                  <h2 id="template-modal-title" className="text-lg font-bold text-[#0a0c11]">
                    {config.pageTitle}
                  </h2>
                  <p className="mt-1 text-base font-semibold text-[#0a0c11]">{config.nameLine}</p>
                  <p className="text-sm text-[#5b616d]">{config.createdByLine}</p>
                </div>
                <div className="max-h-[min(70vh,720px)] space-y-4 overflow-y-auto px-6 py-4">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#0a0c11]">Subject</span>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5548d8] hover:underline"
                      >
                        <Copy className="size-3.5" />
                        Copy
                      </button>
                    </div>
                    <p className="rounded-lg border border-[rgba(0,0,0,0.08)] bg-[#f9f9fa] px-3 py-2.5 text-sm text-[#0a0c11]">
                      {config.subject}
                    </p>
                  </div>
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#0a0c11]">Message</span>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#5548d8] hover:underline"
                      >
                        <Copy className="size-3.5" />
                        Copy
                      </button>
                    </div>
                    <div className="whitespace-pre-wrap rounded-lg border border-[rgba(0,0,0,0.08)] bg-[#f9f9fa] px-3 py-2.5 text-sm text-[#0a0c11]">
                      {config.message}
                    </div>
                  </div>
                  {config.systemApprovalNotice && (
                    <p className="border-l-2 border-[#409b3f] pl-3 text-sm text-[#5b616d]">
                      Editing this content may require approval from the administrator and the client advisor lead.
                    </p>
                  )}
                  <div>
                    <p className="mb-2 text-sm font-medium text-[#0a0c11]">Available variables</p>
                    <div className="flex flex-wrap gap-2">
                      {config.variables.map((v) => (
                        <code
                          key={v}
                          className="rounded-md border border-[rgba(0,0,0,0.08)] bg-[#f2f2f4] px-2 py-1 text-xs text-[#0a0c11]"
                        >
                          {v}
                        </code>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col-reverse gap-2 border-t border-[rgba(0,0,0,0.06)] px-6 py-4 sm:flex-row sm:justify-end sm:gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="h-10 rounded-lg border border-[rgba(0,0,0,0.12)] bg-white px-4 text-sm font-semibold text-[#0a0c11] hover:bg-[#f9f9fa]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="h-10 rounded-lg bg-[#6f61ff] px-4 text-sm font-semibold text-white hover:bg-[#5d52e0]"
                  >
                    Request edit
                  </button>
                </div>
              </>
            )}

            {!isCreate && manageId && !isManage && (
              <div className="p-6">
                <p className="text-sm text-[#5b616d]">Template not found.</p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-4 h-9 rounded-lg bg-[#6f61ff] px-3 text-sm font-semibold text-white"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </AppShell>
  )
}
