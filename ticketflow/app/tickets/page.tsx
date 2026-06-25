'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Plus, Trash2, UserPlus, X } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import TicketTable from '@/components/tickets/TicketTable'
import TicketSlideOver from '@/components/tickets/TicketSlideOver'
import { tickets, teamMembers } from '@/lib/mockData'
import type { Priority, Status } from '@/lib/mockData'

const PAGE_SIZE = 10

export default function TicketsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Status | ''>('')
  const [priorityFilter, setPriorityFilter] = useState<Priority | ''>('')
  const [assigneeFilter, setAssigneeFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [slideOverOpen, setSlideOverOpen] = useState(false)

  const filtered = tickets.filter(t => {
    if (search && !t.subject.toLowerCase().includes(search.toLowerCase()) && !t.requesterName.toLowerCase().includes(search.toLowerCase())) return false
    if (statusFilter && t.status !== statusFilter) return false
    if (priorityFilter && t.priority !== priorityFilter) return false
    if (assigneeFilter && t.assignee !== assigneeFilter) return false
    return true
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('')
    setPriorityFilter('')
    setAssigneeFilter('')
    setPage(1)
  }

  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <TopBar title="Tickets" />
        <main className="flex-1 overflow-y-auto px-8 py-6 space-y-5">
          {/* Filters */}
          <motion.div
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative flex-1 min-w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1) }}
                  placeholder="Search tickets..."
                  className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
                />
              </div>

              <select
                value={statusFilter}
                onChange={e => { setStatusFilter(e.target.value as Status | ''); setPage(1) }}
                className="px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
              >
                <option value="">All Statuses</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
                <option>Closed</option>
              </select>

              <select
                value={priorityFilter}
                onChange={e => { setPriorityFilter(e.target.value as Priority | ''); setPage(1) }}
                className="px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
              >
                <option value="">All Priorities</option>
                <option>Urgent</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <select
                value={assigneeFilter}
                onChange={e => { setAssigneeFilter(e.target.value); setPage(1) }}
                className="px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
              >
                <option value="">All Assignees</option>
                {teamMembers.map(m => <option key={m.id}>{m.name}</option>)}
              </select>

              {(search || statusFilter || priorityFilter || assigneeFilter) && (
                <button onClick={clearFilters} className="flex items-center gap-1 px-3 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <X className="w-3.5 h-3.5" /> Clear
                </button>
              )}

              <div className="ml-auto flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">{filtered.length} tickets</span>
              </div>
            </div>
          </motion.div>

          {/* Bulk actions bar */}
          {selected.length > 0 && (
            <motion.div
              className="bg-violet-50 border border-violet-200 rounded-xl px-4 py-3 flex items-center gap-3"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-sm font-medium text-violet-700">{selected.length} selected</span>
              <div className="flex items-center gap-2 ml-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-violet-700 border border-violet-300 bg-white rounded-lg hover:bg-violet-50 transition-colors">
                  <UserPlus className="w-3.5 h-3.5" /> Assign
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-violet-700 border border-violet-300 bg-white rounded-lg hover:bg-violet-50 transition-colors">
                  <X className="w-3.5 h-3.5" /> Close
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-700 border border-red-200 bg-white rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
              <button onClick={() => setSelected([])} className="ml-auto text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Table */}
          <motion.div
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-900">All Tickets</h2>
              <button
                onClick={() => setSlideOverOpen(true)}
                className="flex items-center gap-2 bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" /> New Ticket
              </button>
            </div>

            {paged.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mb-4">
                  <Search className="w-7 h-7 text-violet-400" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">No tickets found</h3>
                <p className="text-sm text-gray-500">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <TicketTable
                tickets={paged}
                selectable
                selected={selected}
                onToggle={toggleSelect}
              />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  Page {page} of {totalPages} · {filtered.length} total
                </p>
                <div className="flex items-center gap-1">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                    <button
                      key={n}
                      onClick={() => setPage(n)}
                      className={`w-8 h-8 text-sm font-medium rounded-lg transition-colors ${page === n ? 'bg-violet-500 text-white' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
      <TicketSlideOver open={slideOverOpen} onClose={() => setSlideOverOpen(false)} />
    </div>
  )
}
