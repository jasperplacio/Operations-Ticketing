import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import { Inbox } from 'lucide-react'

export default function InboxPage() {
  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <TopBar title="Inbox" />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Inbox className="w-7 h-7 text-violet-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">Inbox is empty</h2>
            <p className="text-sm text-gray-500">New messages will appear here</p>
          </div>
        </main>
      </div>
    </div>
  )
}
