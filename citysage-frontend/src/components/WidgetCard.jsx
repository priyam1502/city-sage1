import React from 'react'
import { motion } from 'framer-motion'

function WidgetCard({ title, children, className = '' }) {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3 }}
      className={`rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 ${className}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">{title}</h3>
      </div>
      <div className="mt-3">{children}</div>
    </motion.div>
  )
}

export default WidgetCard

