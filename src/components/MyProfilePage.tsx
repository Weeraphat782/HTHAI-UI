import type { ReactNode } from 'react'
import { NavLink, Route, Routes, Navigate } from 'react-router-dom'
import { AppShell } from './layout/AppShell'
import { subTabClass } from './clientDetail/tabStyles'
import { ProfileOverviewTab } from './myProfile/ProfileOverviewTab'
import { MyClientsTab } from './myProfile/MyClientsTab'
import { AppointmentScheduleTab } from './myProfile/AppointmentScheduleTab'

function TabLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `inline-flex h-7 items-center rounded-lg px-2.5 text-xs font-semibold backdrop-blur-sm no-underline ${
          subTabClass(isActive)
        }`
      }
    >
      {children}
    </NavLink>
  )
}

export function MyProfilePage() {
  return (
    <AppShell activeNav="profile">
      <div
        className="space-y-6 px-6 pb-10 pt-6"
        data-figma-nodes="221:61524,221:61977,221:57677,266:35513"
      >
        <div className="flex flex-col gap-2">
          <h1 className="text-lg font-semibold leading-6 text-[#0a0c11]">My Profile</h1>
          <p className="text-sm leading-5 text-[#5b616d]">Your performance, clients, and schedule</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <TabLink to="overview">Profile Overview</TabLink>
          <TabLink to="clients">My Clients (8)</TabLink>
          <TabLink to="appointments">Appointment Schedule</TabLink>
        </div>

        <Routes>
          <Route path="overview" element={<ProfileOverviewTab />} />
          <Route path="clients" element={<MyClientsTab />} />
          <Route path="appointments" element={<AppointmentScheduleTab />} />
          <Route index element={<Navigate to="overview" replace />} />
        </Routes>
      </div>
    </AppShell>
  )
}
