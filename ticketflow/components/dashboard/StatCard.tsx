'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  trend: number
  icon: LucideIcon
  suffix?: string
}

export default function StatCard({ title, value, trend, icon: Icon, suffix = '' }: StatCardProps) {
  const [displayed, setDisplayed] = useState(0)
  const isNumeric = typeof value === 'number'
  const isPositive = trend >= 0

  useEffect(() => {
    if (!isNumeric) return
    const target = value as number
    const step = Math.ceil(target / 30)
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, target)
      setDisplayed(current)
      if (current >= target) clearInterval(timer)
    }, 30)
    return () => clearInterval(timer)
  }, [value, isNumeric])

  return (
    <motion.div
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center">
          <Icon className="w-5 h-5 text-violet-500" />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </span>
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">
        {isNumeric ? displayed : value}{suffix}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
    </motion.div>
  )
}
