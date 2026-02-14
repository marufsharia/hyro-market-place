import React, { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPlugins } from '../features/plugins/pluginsSlice'
import Card from '../components/ui/Card'
import RatingStars from '../components/ui/RatingStars'
import { Link } from 'react-router-dom'
import SkeletonLoader from '../components/ui/SkeletonLoader'
import { formatDownloads } from '../utils/formatters'
import { selectFilteredPlugins } from '../features/plugins/pluginsSelectors'

export default function Plugins() {
  const dispatch = useDispatch()
  const { entities: plugins, loading } = useSelector((s) => s.plugins)
  const filters = useSelector((s) => s.filters)
  useEffect(() => {
    if (plugins.length === 0) dispatch(fetchPlugins())
  }, [dispatch, plugins.length])

  // Basic filter logic (client-side for now)
  const list = useMemo(() => {
    let list = plugins
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase()
      list = list.filter((p) => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term))
    }
    if (filters.category !== 'All') {
      list = list.filter((p) => p.category === filters.category)
    }
    if (filters.license && filters.license !== 'All') {
      list = list.filter((p) => p.license === filters.license)
    }
    // Simple sorting by downloads
    if (filters.sort === 'downloads_desc') {
      list = [...list].sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
    } else if (filters.sort === 'rating_desc') {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0))
    }
    return list
  }, [plugins, filters])

  if (loading) {
    return (
      <div className="container py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonLoader key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="container py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map((p) => (
        <Card key={p.id}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={p.logo || '/logos/default.png'} alt={p.name} className="w-8 h-8" />
              <div>
                <div className="font-semibold text-sm">{p.name}</div>
                <div className="text-xs text-gray-500">{p.category}</div>
              </div>
            </div>
            <span className="text-xs">{p.price === 0 ? 'Free' : `$${p.price}`}</span>
          </div>
          <div className="mt-2 text-sm text-gray-700 dark:text-gray-200">{p.shortDescription}</div>
          <div className="mt-2 flex items-center justify-between">
            <RatingStars value={p.rating} />
            <Link to={`/plugin/${p.id}`} className="text-blue-600 text-sm">Details</Link>
          </div>
        </Card>
      ))}
    </div>
  )
}
