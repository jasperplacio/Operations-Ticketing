import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Priority, Status } from "./mockData"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatDateTime(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function timeAgo(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)
  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export function getPriorityColor(priority: Priority): { bg: string; text: string } {
  switch (priority) {
    case 'Urgent': return { bg: 'bg-red-100', text: 'text-red-700' }
    case 'High': return { bg: 'bg-amber-100', text: 'text-amber-700' }
    case 'Medium': return { bg: 'bg-violet-100', text: 'text-violet-700' }
    case 'Low': return { bg: 'bg-gray-100', text: 'text-gray-600' }
  }
}

export function getStatusColor(status: Status): { bg: string; text: string; dot: string } {
  switch (status) {
    case 'Open': return { bg: 'bg-violet-100', text: 'text-violet-700', dot: 'bg-violet-500' }
    case 'In Progress': return { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' }
    case 'Resolved': return { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' }
    case 'Closed': return { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' }
  }
}
