import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from '../components/layout/NavBar'
import Home from '../pages/Home'
import Plugins from '../pages/Plugins'
import PluginDetails from '../pages/PluginDetails'
import Favorites from '../pages/Favorites'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'

export default function AppRoutes() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plugins" element={<Plugins />} />
        <Route path="/plugin/:id" element={<PluginDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/not-found" />} />
      </Routes>
    </Suspense>
  )
}
