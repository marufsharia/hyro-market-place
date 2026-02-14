import React from 'react'

export default function Button({ onClick, children, className = '' }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 ${className}`}>
      {children}
    </button>
  )
}
