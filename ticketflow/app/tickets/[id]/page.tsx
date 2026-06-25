'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Paperclip, Send, Tag, CheckCircle } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import { tickets, teamMembers } from '@/lib/mockData'
import type { Status, Priority } from '@/lib/mockData'
import { getPriorityColor, getStatusColor, formatDateTime, timeAgo, formatDate } from '@/lib/utils'

interface Props {
  params: Promise<{ id: string }>
}

export default function TicketDetailPage({ params }: Props) {
  const { id } = use(params)
  const router = useRouter()
  const ticket = tickets.find(t => t.id === id)

  const [status, setStatus] = useState<Status>(ticket?.status ?? 'Open')
  const [priority, setPriority] = useState<Priority>(ticket?.priority ?? 'Medium')
  const [assignee, setAssignee] = useState(ticket?.assignee ?? '')
  const [reply, setReply] = useState('')

  if (!ticket) {
    return (
      <div className="flex h-screen bg-cream-100">
        <Sidebar />
        <div className="flex-1 ml-60 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Ticket not found</h2>
            <button onClick={() => router.push('/tickets')} className="text-violet-500 hover:underline text-sm">
              Back to tickets
            </button>
          </div>
        </div>
      </div>
    )
  }

  const s = getStatusColor(status)
  const p = getPriorityColor(priority)

  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-8 py-4 bg-cream-100 border-b border-gray-100">
          <button onClick={() => router.push('/tickets')} className="p-2 rounded-lg hover:bg-white/70 transition-colors">
            <ArrowLeft className="w-4 h-4 text-gray-600" />
          </button>
          <div>
            <p className="text-xs text-gray-500 font-medium">{ticket.id}</p>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">{ticket.subject}</h1>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto px-8 py-6">
          <div className="grid grid-cols-[1fr_320px] gap-6 max-w-6xl">
            {/* Left — main content */}
            <motion.div
              className="space-y-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Description */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Description</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{ticket.description}</p>
                {ticket.tags.length > 0 && (
                  <div className="flex items-center gap-2 mt-4 flex-wrap">
                    <Tag className="w-3.5 h-3.5 text-gray-400" />
                    {ticket.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Comments */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-5">Activity</h3>
                <div className="space-y-4">
                  {ticket.comments.map(comment => (
                    <div key={comment.id} className={`flex gap-3 ${comment.isAgent ? '' : 'flex-row-reverse'}`}>
                      <img src={comment.authorAvatar} alt={comment.author} className="w-8 h-8 rounded-full flex-shrink-0" />
                      <div className={`max-w-[80%] ${comment.isAgent ? '' : 'items-end'} flex flex-col gap-1`}>
                        <div className={`flex items-center gap-2 ${comment.isAgent ? '' : 'flex-row-reverse'}`}>
                          <span className="text-xs font-semibold text-gray-900">{comment.author}</span>
                          <span className="text-xs text-gray-400">{timeAgo(comment.timestamp)}</span>
                        </div>
                        <div className={`px-4 py-2.5 rounded-xl text-sm text-gray-700 ${comment.isAgent ? 'bg-gray-50 rounded-tl-sm' : 'bg-violet-50 rounded-tr-sm'}`}>
                          {comment.message}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply box */}
                <div className="mt-6 pt-5 border-t border-gray-100">
                  <textarea
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    rows={3}
                    placeholder="Write a reply..."
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
                  />
                  <div className="flex items-center justify-between mt-3">
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setReply('')}
                      disabled={!reply.trim()}
                      className="flex items-center gap-2 bg-violet-500 hover:bg-violet-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                      <Send className="w-4 h-4" /> Send Reply
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right — metadata */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
            >
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Status</label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as Status)}
                    className={`w-full px-3 py-2 text-sm font-medium rounded-lg border focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition ${s.bg} ${s.text} border-transparent`}
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Priority</label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as Priority)}
                    className={`w-full px-3 py-2 text-sm font-medium rounded-lg border focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition ${p.bg} ${p.text} border-transparent`}
                  >
                    <option>Urgent</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Assignee</label>
                  <select
                    value={assignee}
                    onChange={e => setAssignee(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition bg-white"
                  >
                    {teamMembers.map(m => <option key={m.id}>{m.name}</option>)}
                  </select>
                  <div className="flex items-center gap-2 mt-2">
                    <img
                      src={teamMembers.find(m => m.name === assignee)?.avatar ?? ticket.assigneeAvatar}
                      alt={assignee}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-xs text-gray-600">{assignee}</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Requester</p>
                    <p className="text-sm font-medium text-gray-900">{ticket.requesterName}</p>
                    <p className="text-xs text-gray-500">{ticket.requesterEmail}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Category</p>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {ticket.category}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Created</p>
                    <p className="text-xs text-gray-600">{formatDate(ticket.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Last Updated</p>
                    <p className="text-xs text-gray-600">{formatDateTime(ticket.updatedAt)}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStatus('Resolved')}
                className="w-full flex items-center justify-center gap-2 bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
              >
                <CheckCircle className="w-4 h-4" /> Resolve Ticket
              </button>
              <button
                onClick={() => setStatus('Closed')}
                className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Close Ticket
              </button>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
