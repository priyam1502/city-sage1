import React, { useState } from 'react'
import { motion } from 'framer-motion'

function Navbar({ onSearch }) {
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (onSearch) onSearch(query)
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-glass-dark/40 bg-glass-dark/40 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
        <div className="text-lg font-semibold tracking-wide">CitySage</div>
        <form onSubmit={handleSubmit} className="flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places, facilities, emergencies..."
            className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </form>
        <div className="w-9 h-9 rounded-full bg-white/10 border border-white/10" />
      </div>
    </motion.header>
  )
}

export default Navbar

