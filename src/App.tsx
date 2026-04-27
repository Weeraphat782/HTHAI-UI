import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Dashboard } from './components/Dashboard'
import { ClientModulePage } from './components/ClientModulePage'
import { ClientDetailIndexRedirect, ClientDetailPage } from './components/ClientDetailPage'
import { TemplateManagementPage } from './components/TemplateManagementPage'
import { TaskManagementPage } from './components/TaskManagementPage'
import { MyProfilePage } from './components/MyProfilePage'
import { MarketingActivitiesPage } from './components/MarketingActivitiesPage'
import { FeedModulesPage } from './components/FeedModulesPage'
import { FeedModuleDetailPage } from './components/FeedModuleDetailPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/task-management" element={<TaskManagementPage />} />
        <Route path="/client-module" element={<ClientModulePage view="all" />} />
        <Route path="/client-module/vic" element={<ClientModulePage view="vic" />} />
        <Route path="/client-module/my" element={<ClientModulePage view="my" />} />
        <Route path="/client-module/my/empty" element={<ClientModulePage view="my-empty" />} />
        <Route path="/client-module/client/:clientId" element={<ClientDetailIndexRedirect />} />
        <Route path="/client-module/client/:clientId/*" element={<ClientDetailPage />} />
        <Route path="/template-management" element={<TemplateManagementPage />} />
        <Route path="/template-management/create" element={<TemplateManagementPage />} />
        <Route path="/template-management/manage/:templateId" element={<TemplateManagementPage />} />
        <Route path="/my-profile/*" element={<MyProfilePage />} />
        <Route path="/marketing-activities" element={<MarketingActivitiesPage />} />
        <Route path="/feed-modules" element={<FeedModulesPage />} />
        <Route path="/feed-modules/:feedId" element={<FeedModuleDetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
