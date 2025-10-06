import React from 'react'

export default function Heading({title, className = 'text-2xl font-bold text-link'}: {title: string, className?: string}) {
  return (
        <h1 className={`${className}`}>{title}</h1>
  )
}
