'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { formatDate, getPriorityColor, getStatusColor } from '@/lib/utils'
import type { Ticket } from '@/lib/mockData'

interface Props {
  tickets: Ticket[]
  selectable?: boolean
  selected?: string[]
  onToggle?: (id: string) => void
}

export default function TicketTable({ tickets, selectable, selected = [], onToggle }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            {selectable && <th className="pb-3 px-4 w-10"></th>}
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">ID</th>
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Subject</th>
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Requester</th>
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Priority</th>
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Assigned To</th>
            <th className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Created</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket, i) => {
            const p = getPriorityColor(ticket.priority)
            const s = getStatusColor(ticket.status)
            const isSelected = selected.includes(ticket.id)
            return (
              <motion.tr
                key={ticket.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.02 }}
                className={`border-b border-gray-50 hover:bg-cream-50 transition-colors cursor-pointer ${isSelected ? 'bg-violet-50' : ''}`}
              >
                {selectable && (
                  <td className="py-3 px-4" onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggle?.(ticket.id)}
                      className="w-4 h-4 rounded border-gray-300 accent-violet-500"
                    />
                  </td>
                )}
                <td className="py-3 px-4">
                  <Link href={`/tickets/${ticket.id}`} className="text-violet-600 font-medium hover:underline">
                    {ticket.id}
                  </Link>
                </td>
                <td className="py-3 px-4 max-w-xs">
                  <Link href={`/tickets/${ticket.id}`} className="text-gray-900 hover:text-violet-600 font-medium truncate block">
                    {ticket.subject}
                  </Link>
                </td>
                <td className="py-3 px-4">
                  <div>
                    <p className="text-gray-900 font-medium">{ticket.requesterName}</p>
                    <p className="text-gray-400 text-xs">{ticket.requesterEmail}</p>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.bg} ${p.text}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.bg} ${s.text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${ticket.status === 'Open' ? 'animate-pulse' : ''}`} />
                    {ticket.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <img src={ticket.assigneeAvatar} alt={ticket.assignee} className="w-6 h-6 rounded-full" />
                    <span className="text-gray-700 text-xs">{ticket.assignee}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-500 text-xs whitespace-nowrap">
                  {formatDate(ticket.createdAt)}
                </td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
