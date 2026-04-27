import { useState } from 'react'
import { Search, Plus, ChevronDown } from 'lucide-react'
import { AppShell } from './layout/AppShell'
import { FEED_ITEMS } from '../data/feedModules'
import { FeedLearningCard } from './feedModules/FeedLearningCard'
import { FeedModuleCreateModal } from './feedModules/FeedModuleCreateModal'

export function FeedModulesPage() {
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <AppShell activeNav="feed">
      <div className="space-y-6 px-6 pb-10 pt-6" data-figma-nodes="314:40701,331:42407,331:43482">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[560px] space-y-1">
            <h1 className="text-lg font-semibold leading-6 text-[#0a0c11]">Feed Modules</h1>
            <p className="text-sm leading-5 text-[#0a0c11]">
              Access training materials, system tutorials, marketing contents, and store resource to enhance
              your skills.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 self-start rounded-lg border border-[rgba(0,0,0,0.09)] bg-[#6f61ff] px-2 py-1 text-xs font-semibold text-white shadow-sm"
          >
            <Plus className="size-4" strokeWidth={2} />
            Create Content
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex h-10 w-full min-w-[200px] max-w-[320px] items-center gap-2 rounded-[10px] border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2.5">
            <Search className="size-[18px] shrink-0 text-[#5b616d]" strokeWidth={2} />
            <span className="text-[13px] text-[#8c929c]">Search by title, description or tag</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="flex h-10 w-[146px] items-center justify-between gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-[13px] font-semibold text-[#0a0c11] shadow-sm"
            >
              All Types
              <ChevronDown className="size-[18px] text-[#5b616d]" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex h-10 w-[146px] items-center justify-between gap-1.5 rounded-[10px] border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-2.5 text-[13px] font-semibold text-[#0a0c11] shadow-sm"
            >
              All Categories
              <ChevronDown className="size-[18px] text-[#5b616d]" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 justify-items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEED_ITEMS.map((item) => (
            <div key={item.id} className="flex justify-center sm:justify-stretch">
              <FeedLearningCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <FeedModuleCreateModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </AppShell>
  )
}
