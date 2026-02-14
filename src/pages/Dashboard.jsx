import React from 'react'
import Card from '../components/ui/Card'
import { useSelector } from 'react-redux'

export default function Dashboard() {
  const plugins = useSelector((s) => s.plugins.entities)
  const total = plugins.length
  const downloads = plugins.reduce((a, b) => a + (b.downloads || 0), 0)
  const avgRating = (plugins.reduce((a, b) => a + (b.rating || 0), 0) / (plugins.length || 1)).toFixed(1)
  const updated = plugins.map((p) => p.lastUpdated).sort().slice(-5)
  return (
    <div className="container py-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <div className="text-sm text-gray-600">Total Plugins</div>
        <div className="text-2xl font-semibold">{total}</div>
      </Card>
      <Card>
        <div className="text-sm text-gray-600">Total Downloads</div>
        <div className="text-2xl font-semibold">{downloads.toLocaleString()}</div>
      </Card>
      <Card>
        <div className="text-sm text-gray-600">Average Rating</div>
        <div className="text-2xl font-semibold">{avgRating} / 5</div>
      </Card>
      <Card>
        <div className="text-sm text-gray-600">Recently Updated</div>
        <div className="text-sm">{updated.join(', ')}</div>
      </Card>
    </div>
  )
}
