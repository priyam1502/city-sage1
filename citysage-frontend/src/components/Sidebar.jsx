import React from 'react'
import { motion } from 'framer-motion'

const links = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'traffic', label: 'Traffic' },
  { key: 'air', label: 'Air Quality' },
  { key: 'energy', label: 'Energy' },
  { key: 'water', label: 'Water' },
  { key: 'safety', label: 'Safety' },
]

function Sidebar({ current, onSelect }) {
  return (
    <motion.aside
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="hidden md:block w-60 p-4 border-r border-white/10 bg-white/5"
    >
      <nav className="space-y-1">
        {links.map((link) => (
          <button
            key={link.key}
            onClick={() => onSelect?.(link.key)}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              current === link.key
                ? 'bg-indigo-500/20 text-indigo-300'
                : 'hover:bg-white/10 text-slate-300'
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </motion.aside>
  )
}

export default Sidebar

