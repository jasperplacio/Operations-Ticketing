'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { ticketVolumeData, statusBreakdownData } from '@/lib/mockData'

export function VolumeChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Tickets Over Time</h3>
      <p className="text-sm text-gray-500 mb-4">Last 7 days</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={ticketVolumeData}>
          <defs>
            <linearGradient id="violetGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C5CFC" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#7C5CFC" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }}
          />
          <Area
            type="monotone"
            dataKey="tickets"
            stroke="#7C5CFC"
            strokeWidth={2}
            fill="url(#violetGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function StatusPieChart() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Status Breakdown</h3>
      <p className="text-sm text-gray-500 mb-4">Current ticket distribution</p>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={statusBreakdownData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {statusBreakdownData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
          <Legend
            formatter={(value) => <span style={{ fontSize: '12px', color: '#6B7280' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
