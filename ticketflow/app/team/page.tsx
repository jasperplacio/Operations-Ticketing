'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserPlus, Mail, X } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import { teamMembers } from '@/lib/mockData'

export default function TeamPage() {
  const [inviteOpen, setInviteOpen] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('Support Agent')

  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <TopBar title="Team" />
        <main className="flex-1 overflow-y-auto px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Team Members</h2>
              <p className="text-sm text-gray-500 mt-0.5">{teamMembers.length} members</p>
            </div>
            <button
              onClick={() => setInviteOpen(true)}
              className="flex items-center gap-2 bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <UserPlus className="w-4 h-4" /> Invite Member
            </button>
          </div>

          <div className="grid grid-cols-4 gap-5">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.05 }}
              >
                <div className="relative mb-3">
                  <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full" />
                  <span className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${member.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-gray-300'}`} />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-0.5">{member.name}</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700 mb-2">
                  {member.role}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                  <Mail className="w-3 h-3" />
                  <span className="truncate max-w-[140px]">{member.email}</span>
                </div>
                <div className="w-full grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-lg font-bold text-amber-600">{member.openTickets}</p>
                    <p className="text-xs text-gray-400">Open</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-emerald-600">{member.resolvedTickets}</p>
                    <p className="text-xs text-gray-400">Resolved</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>

      {/* Invite modal */}
      <AnimatePresence>
        {inviteOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/20 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInviteOpen(false)}
            />
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md"
                initial={{ scale: 0.95, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 10 }}
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-semibold text-gray-900">Invite Team Member</h2>
                  <button onClick={() => setInviteOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={e => setInviteEmail(e.target.value)}
                      placeholder="colleague@company.com"
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
                    <select
                      value={inviteRole}
                      onChange={e => setInviteRole(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition bg-white"
                    >
                      <option>Support Agent</option>
                      <option>Senior Agent</option>
                      <option>Support Lead</option>
                      <option>QA Specialist</option>
                      <option>Admin</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setInviteOpen(false)} className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button
                    onClick={() => setInviteOpen(false)}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-violet-500 hover:bg-violet-600 rounded-lg transition-colors"
                  >
                    Send Invite
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
