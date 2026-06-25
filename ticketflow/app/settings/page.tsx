import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import { Settings } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <TopBar title="Settings" />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Settings className="w-7 h-7 text-violet-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">Settings</h2>
            <p className="text-sm text-gray-500">Workspace configuration coming soon</p>
          </div>
        </main>
      </div>
    </div>
  )
}
