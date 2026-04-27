import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Folder,
  LayoutGrid,
  FileText,
  Activity,
  Search,
  ChevronLeft,
  MoreVertical,
} from 'lucide-react'

const navItems: { label: string; to: string; icon: typeof LayoutDashboard }[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Task Management', to: '/task-management', icon: ClipboardList },
  { label: 'Client Module', to: '/client-module', icon: Users },
  { label: 'Product Inventory Module', to: '#', icon: Folder },
  { label: 'Feed Modules', to: '/feed-modules', icon: LayoutGrid },
  { label: 'Template Management', to: '/template-management', icon: FileText },
  { label: 'Marketing & In-Store Activities', to: '/marketing-activities', icon: Activity },
]

type ActiveNav = 'dashboard' | 'tasks' | 'clients' | 'feed' | 'templates' | 'profile' | 'marketing'

export function AppShell({ activeNav, children }: { activeNav: ActiveNav; children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#f9f9fa] text-[#0a0c11]">
      <aside
        className={`relative flex shrink-0 flex-col justify-between border-r border-[rgba(0,0,0,0.06)] bg-white transition-[width] duration-200 ${
          sidebarCollapsed ? 'w-[72px]' : 'w-[300px]'
        }`}
      >
        <div className="flex flex-col">
          <div className="relative p-2">
            <div className="flex items-center gap-3 rounded-xl border border-transparent px-2 py-3.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0a0c11]">
                <span className="text-xs font-semibold text-white">B</span>
              </div>
              {!sidebarCollapsed && (
                <>
                  <span className="flex-1 truncate text-sm font-semibold">BRAND NAME</span>
                  <span className="rounded-lg border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.8)] px-1.5 py-0.5 text-xs font-semibold shadow-sm">
                    v1.0
                  </span>
                </>
              )}
            </div>
            <button
              type="button"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="absolute right-0 top-[66px] z-10 flex size-6 translate-x-1/2 items-center justify-center rounded-md border border-[rgba(0,0,0,0.06)] bg-[rgba(242,242,244,0.9)] shadow-sm backdrop-blur-sm"
              onClick={() => setSidebarCollapsed((c) => !c)}
            >
              <ChevronLeft
                className={`size-3.5 text-[#5b616d] transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {!sidebarCollapsed && (
            <p className="px-6 pb-0 pt-6 text-[10px] font-normal uppercase tracking-wide text-[#8c929c]">
              GENERAL
            </p>
          )}
          <nav className={`flex flex-col gap-0.5 py-2 ${sidebarCollapsed ? 'px-2' : 'px-3'}`}>
            {navItems.map((item) => {
              const Icon = item.icon
              const isClient = item.to === '/client-module'
              const isTemplates = item.to === '/template-management'
              const isTasks = item.to === '/task-management'
              const isMarketing = item.to === '/marketing-activities'
              const isFeed = item.to === '/feed-modules'
              const active =
                (activeNav === 'dashboard' && item.to === '/') ||
                (activeNav === 'tasks' && isTasks) ||
                (activeNav === 'clients' && isClient) ||
                (activeNav === 'feed' && isFeed) ||
                (activeNav === 'templates' && isTemplates) ||
                (activeNav === 'marketing' && isMarketing)
              const isHash = item.to === '#'
              const className = `flex h-10 items-center gap-2 rounded-[10px] px-3 py-1 text-sm font-semibold no-underline transition-colors ${
                active
                  ? 'bg-[rgba(111,97,255,0.12)] text-[#5548d8]'
                  : 'text-[#5b616d] hover:bg-[rgba(0,0,0,0.04)]'
              } ${sidebarCollapsed ? 'justify-center px-0' : ''}`

              if (isHash) {
                return (
                  <a
                    key={item.label}
                    href="#"
                    title={sidebarCollapsed ? item.label : undefined}
                    className={className}
                    onClick={(e) => e.preventDefault()}
                  >
                    <Icon className="size-[18px] shrink-0" strokeWidth={2} />
                    {!sidebarCollapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
                  </a>
                )
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={className}
                >
                  <Icon className="size-[18px] shrink-0" strokeWidth={2} />
                  {!sidebarCollapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className={`p-2 pb-4 ${sidebarCollapsed ? 'px-2' : ''}`}>
          <Link
            to="/my-profile/overview"
            title="My Profile"
            className={`flex items-center gap-3 rounded-xl border border-[rgba(0,0,0,0.09)] bg-white px-2 py-3.5 no-underline text-inherit transition-colors hover:bg-[rgba(0,0,0,0.02)] ${
              sidebarCollapsed ? 'justify-center' : ''
            }`}
          >
            <div className="relative shrink-0">
              <div className="flex size-9 items-center justify-center rounded-full border border-[rgba(0,0,0,0.03)] bg-[#6f61ff] text-xs font-semibold text-white">
                IM
              </div>
              <span className="absolute bottom-0 right-0 size-1.5 rounded-full border-2 border-white bg-[#409b3f]" />
            </div>
            {!sidebarCollapsed && (
              <>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold leading-5">Isabella Martinez</p>
                  <p className="truncate text-xs leading-4 text-[#8c929c]">isabella.m@hthai.co.th</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                  }}
                  className="shrink-0 text-[#5b616d]"
                  aria-label="More options"
                >
                  <MoreVertical className="size-[18px]" />
                </button>
              </>
            )}
          </Link>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex h-14 items-center justify-between border-b border-[rgba(0,0,0,0.06)] bg-white px-4">
          <p className="text-center text-[13px] text-[#5b616d]">Wednesday, December 24, 2025</p>
          <div className="flex h-8 w-80 max-w-full items-center gap-1 rounded-lg border border-[rgba(0,0,0,0.03)] bg-[#f2f2f4] px-2">
            <Search className="size-4 shrink-0 text-[#5b616d]" strokeWidth={2} />
            <span className="text-xs text-[#8c929c]">Search</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}
