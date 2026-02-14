import React, { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import RatingStars from '../components/ui/RatingStars'
import Card from '../components/ui/Card'
import { formatDownloads } from '../utils/formatters'

export default function PluginDetails() {
  const { id } = useParams()
  const plugins = useSelector((s) => s.plugins.entities)
  const plugin = useMemo(() => plugins.find((p) => p.id === id), [plugins, id])

  if (!plugin) {
    return (
      <div className="container p-6">
        <Card>
          <div className="text-xl font-semibold">Plugin not found</div>
        </Card>
      </div>
    )
  }

  return (
    <div className="container py-6 space-y-4">
      <Card>
        <div className="flex items-center space-x-4">
          <img src={plugin.logo} alt={plugin.name} className="w-12 h-12" />
          <div>
            <div className="text-xl font-semibold">{plugin.name}</div>
            <div className="text-sm text-gray-600">Version {plugin.version} • {plugin.compatibility}</div>
          </div>
          <div className="ml-auto text-sm"><span className="mr-2">Downloads:</span>{formatDownloads(plugin.downloads || 0)}</div>
        </div>
      </Card>
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="font-semibold mb-2">Overview</div>
            <p>{plugin.shortDescription}</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Technical Info</div>
            <ul className="text-sm text-gray-700">
              <li>License: {plugin.license}</li>
              <li>PHP Requirement: {plugin.requiredPhp}</li>
              <li>Laravel: {plugin.requiredLaravel}</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}
