import { NavLink, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { AppShell } from './layout/AppShell'
import { subTabClass } from './clientDetail/tabStyles'
import { OverviewTab } from './clientDetail/OverviewTab'
import { PurchaseHistoryTab } from './clientDetail/PurchaseHistoryTab'
import { WishlistTab } from './clientDetail/WishlistTab'
import { TimelineTab } from './clientDetail/TimelineTab'

const tabs = [
  { path: 'overview' as const, label: 'Client Overview' },
  { path: 'purchases' as const, label: 'Purchase History' },
  { path: 'wishlist' as const, label: 'Wishlist' },
  { path: 'timeline' as const, label: 'Client Timeline' },
]

export function ClientDetailPage() {
  const { clientId = 'john-doe' } = useParams()
  const base = `/client-module/client/${clientId}`

  return (
    <AppShell activeNav="clients">
      <div
        className="min-h-0 space-y-4 px-4 pb-10 pt-4 md:px-6 md:pt-6"
        data-figma-nodes="212:59471,212:59971,212:60474,212:61129,212:61521,187:13156,187:14264,187:15149,123:7963"
      >
        <NavLink
          to="/client-module"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5b616d] no-underline hover:text-[#0a0c11]"
        >
          <ChevronLeft className="size-4" />
          Back to Client Module
        </NavLink>

        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <NavLink
              key={t.path}
              to={`${base}/${t.path}`}
              className={({ isActive }) =>
                `inline-flex h-7 items-center rounded-lg px-2.5 text-xs font-semibold no-underline backdrop-blur-sm ${subTabClass(isActive)}`
              }
            >
              {t.label}
            </NavLink>
          ))}
        </div>

        <Routes>
          <Route path="overview" element={<OverviewTab />} />
          <Route path="purchases" element={<PurchaseHistoryTab />} />
          <Route path="wishlist" element={<WishlistTab />} />
          <Route path="timeline" element={<TimelineTab />} />
          <Route index element={<Navigate to="overview" replace />} />
        </Routes>
      </div>
    </AppShell>
  )
}

export function ClientDetailIndexRedirect() {
  const { clientId = 'john-doe' } = useParams()
  return <Navigate to={`/client-module/client/${clientId}/overview`} replace />
}
