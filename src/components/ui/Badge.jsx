import React from 'react'

export default function Badge({ label, color = 'gray' }) {
  const colors = {
    green: 'bg-green-500',
    gray: 'bg-gray-500',
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500'
  }
  return <span className={`px-2 py-1 text-xs text-white rounded ${colors[color] || colors.gray}`}>{label}</span>
}
