import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPlugins } from '../features/plugins/pluginsSlice'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import RatingStars from '../components/ui/RatingStars'

export default function Home() {
  const dispatch = useDispatch()
  const { entities: plugins, loading } = useSelector((s) => s.plugins)
  useEffect(() => {
    if (plugins.length === 0) dispatch(fetchPlugins())
  }, [dispatch, plugins.length])
  const featured = plugins.filter((p) => p.featured).slice(0, 4)
  return (
    <div className="container py-8 space-y-6">
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold">Hyro Market Place</h1>
        <p className="mt-2">A modern SaaS plugin marketplace—discover, install, and manage plugins.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Featured Plugins</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featured.map((p) => (
            <Card key={p.id}>
              <div className="flex items-center space-x-3">
                <img src={p.logo || '/logos/default.png'} alt={p.name} className="w-8 h-8" />
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-gray-500">{p.shortDescription}</div>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <RatingStars value={p.rating || 4.5} />
                <Link to={`/plugin/${p.id}`} className="text-sm text-blue-600">Details</Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Top Downloads</h2>
        <div className="flex flex-wrap gap-4">
          {plugins.slice(0, 6).map((p) => (
            <div key={p.id} className="px-3 py-2 bg-white/90 rounded shadow-sm">{p.name} • {p.downloads?.toLocaleString?.() ?? 0}</div>
          ))}
        </div>
      </section>
    </div>
  )
}
