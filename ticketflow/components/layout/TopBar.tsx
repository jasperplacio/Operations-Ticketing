'use client'

import { Search, Bell, Plus } from 'lucide-react'
import { useState } from 'react'
import TicketSlideOver from '@/components/tickets/TicketSlideOver'

interface TopBarProps {
  title: string
}

export default function TopBar({ title }: TopBarProps) {
  const [slideOverOpen, setSlideOverOpen] = useState(false)

  return (
    <>
      <header className="flex items-center justify-between px-8 py-4 bg-cream-100 border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tickets..."
              className="pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
            />
          </div>
          <button className="relative p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors">
            <Bell className="w-4 h-4 text-gray-500" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">3</span>
          </button>
          <button
            onClick={() => setSlideOverOpen(true)}
            className="flex items-center gap-2 bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Ticket
          </button>
        </div>
      </header>
      <TicketSlideOver open={slideOverOpen} onClose={() => setSlideOverOpen(false)} />
    </>
  )
}
