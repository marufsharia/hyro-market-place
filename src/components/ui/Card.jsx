import React from 'react'

export default function Card({ children, className = '' }) {
  return (
    <div className={`rounded-xl shadow-md bg-white/90 dark:bg-gray-800/90 p-4 ${className}`}>
      {children}
    </div>
  )
}
