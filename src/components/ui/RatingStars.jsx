import React from 'react'

export default function RatingStars({ value = 0, max = 5 }) {
  const stars = Array.from({ length: max }).map((_, i) => (
    <span key={i}>{i < Math.round(value) ? '★' : '☆'}</span>
  ))
  return <span className="text-yellow-500">{stars}</span>
}
