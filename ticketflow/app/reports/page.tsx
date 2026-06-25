'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { Ticket, AlertCircle, CheckCircle, Clock, Users, TrendingUp } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import { ticketVolumeData, ticketsByCategoryData, ticketsByAgentData, teamMembers } from '@/lib/mockData'

const ranges = ['This week', 'This month', 'This quarter', 'Custom']

const kpis = [
  { title: 'Tickets Created', value: 50, trend: 12, icon: Ticket },
  { title: 'Tickets Resolved', value: 15, trend: 8, icon: CheckCircle },
  { title: 'Open Tickets', value: 21, trend: -3, icon: AlertCircle },
  { title: 'Avg. Response Time', value: '2.4h', trend: -8, icon: Clock },
  { title: 'Customer Satisfaction', value: '94%', trend: 2, icon: TrendingUp },
  { title: 'Active Agents', value: 5, trend: 0, icon: Users },
]

export default function ReportsPage() {
  const [range, setRange] = useState('This month')

  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <TopBar title="Reports" />
        <main className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          {/* Range filter */}
          <div className="flex items-center gap-2">
            {ranges.map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${range === r ? 'bg-violet-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* KPI grid */}
          <motion.div
            className="grid grid-cols-3 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {kpis.map(({ title, value, trend, icon: Icon }) => (
              <div key={title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 bg-violet-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-violet-500" />
                  </div>
                  {trend !== 0 && (
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trend > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {trend > 0 ? '+' : ''}{trend}%
                    </span>
                  )}
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-0.5">{value}</div>
                <p className="text-sm text-gray-500">{title}</p>
              </div>
            ))}
          </motion.div>

          {/* Volume chart */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-1">Ticket Volume Trend</h3>
            <p className="text-sm text-gray-500 mb-5">{range}</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={ticketVolumeData}>
                <defs>
                  <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C5CFC" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7C5CFC" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
                <Area type="monotone" dataKey="tickets" stroke="#7C5CFC" strokeWidth={2} fill="url(#grad2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Two bar charts */}
          <div className="grid grid-cols-2 gap-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-5">Tickets by Category</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={ticketsByCategoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="category" type="category" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
                  <Bar dataKey="count" fill="#7C5CFC" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-5">Tickets by Agent</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={ticketsByAgentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="agent" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
                  <Legend formatter={v => <span style={{ fontSize: '12px', color: '#6B7280' }}>{v}</span>} />
                  <Bar dataKey="open" name="Open" fill="#7C5CFC" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="resolved" name="Resolved" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Agent performance table */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-5">Agent Performance</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Agent', 'Open', 'Resolved', 'Avg Response', 'Satisfaction'].map(h => (
                    <th key={h} className="pb-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {teamMembers.map(m => (
                  <tr key={m.id} className="border-b border-gray-50 hover:bg-cream-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={m.avatar} alt={m.name} className="w-7 h-7 rounded-full" />
                        <div>
                          <p className="font-medium text-gray-900">{m.name}</p>
                          <p className="text-xs text-gray-400">{m.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-amber-700 font-semibold">{m.openTickets}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-emerald-700 font-semibold">{m.resolvedTickets}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{(1.5 + Math.random() * 3).toFixed(1)}h</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        {88 + Math.floor(Math.random() * 10)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
