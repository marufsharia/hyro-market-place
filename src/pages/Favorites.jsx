import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Card from '../components/ui/Card'
import { Link } from 'react-router-dom'
import { removeFavorite } from '../features/favorites/favoritesSlice'
import RatingStars from '../components/ui/RatingStars'
import { formatDownloads } from '../utils/formatters'

export default function Favorites() {
  const dispatch = useDispatch()
  const ids = useSelector((s) => s.favorites.ids)
  const plugins = useSelector((s) => s.plugins.entities)
  const favs = ids.map((id) => plugins.find((p) => p.id === id)).filter(Boolean)
  if (!favs.length) {
    return (
      <div className="container p-6 text-center">No favorites yet. Add some plugins you love!</div>
    )
  }
  return (
    <div className="container py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {favs.map((p) => (
        <Card key={p.id}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={p.logo} alt={p.name} className="w-8 h-8" />
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-xs text-gray-500">{p.category}</div>
              </div>
            </div>
            <button onClick={() => dispatch(removeFavorite(p.id))} className="text-xs text-red-600">Remove</button>
          </div>
          <div className="mt-2 text-sm text-gray-700">{p.shortDescription}</div>
          <div className="mt-2 flex items-center justify-between">
            <RatingStars value={p.rating} />
            <Link to={`/plugin/${p.id}`} className="text-blue-600 text-sm">Details</Link>
          </div>
        </Card>
      ))}
    </div>
  )
}
