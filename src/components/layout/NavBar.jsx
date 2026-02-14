import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function NavBar() {
  const favCount = useSelector((s) => s.favorites.ids.length)
  const dark = useSelector((s) => s.ui.darkMode)
  return (
    <nav className={`w-full sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 shadow-md`}>
      <div className="container flex items-center justify-between h-16 px-4">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-xl font-semibold">Hyro Market Place</Link>
          <Link to="/plugins" className="text-sm">Plugins</Link>
          <Link to="/dashboard" className="text-sm">Dashboard</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/favorites" className="relative">
            <span className="text-sm">Favorites</span>
            {favCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-yellow-500 text-white text-xs">
                {favCount}
              </span>
            )}
          </Link>
          <button aria-label="Toggle dark mode" className="px-3 py-2 rounded bg-gray-200" onClick={() => document.body.classList.toggle('dark')}>Dark</button>
        </div>
      </div>
    </nav>
  )
}
