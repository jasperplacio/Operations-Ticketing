'use client'

import { motion } from 'framer-motion'
import { Ticket, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import TopBar from '@/components/layout/TopBar'
import StatCard from '@/components/dashboard/StatCard'
import { VolumeChart, StatusPieChart } from '@/components/dashboard/TicketChart'
import TicketTable from '@/components/tickets/TicketTable'
import { tickets, dashboardStats } from '@/lib/mockData'

export default function DashboardPage() {
  const recentTickets = tickets.slice(0, 8)

  return (
    <div className="flex h-screen bg-cream-100">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        <TopBar title="Dashboard" />
        <main className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          {/* Stat cards */}
          <motion.div
            className="grid grid-cols-4 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <StatCard
              title="Total Tickets"
              value={dashboardStats.totalTickets}
              trend={dashboardStats.totalTicketsTrend}
              icon={Ticket}
            />
            <StatCard
              title="Open Tickets"
              value={dashboardStats.openTickets}
              trend={dashboardStats.openTicketsTrend}
              icon={AlertCircle}
            />
            <StatCard
              title="Resolved Today"
              value={dashboardStats.resolvedToday}
              trend={dashboardStats.resolvedTodayTrend}
              icon={CheckCircle}
            />
            <StatCard
              title="Avg. Response Time"
              value={dashboardStats.avgResponseTime}
              trend={dashboardStats.avgResponseTimeTrend}
              icon={Clock}
            />
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-5">
            <VolumeChart />
            <StatusPieChart />
          </div>

          {/* Recent tickets */}
          <motion.div
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-gray-900">Recent Tickets</h2>
                <p className="text-sm text-gray-500">Latest support requests</p>
              </div>
            </div>
            <TicketTable tickets={recentTickets} />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
