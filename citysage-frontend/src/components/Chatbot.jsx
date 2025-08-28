import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Chatbot() {
  const [open, setOpen] = useState(true)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! Ask me about traffic, air, or energy.' }
  ])

  async function sendMessage() {
    const text = input.trim()
    if (!text) return
    const next = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      })
      const data = await res.json()
      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch (e) {
      setMessages([...next, { role: 'assistant', content: 'Sorry, I had an issue reaching the server.' }])
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setOpen(!open)}
        className="mb-2 rounded-full bg-indigo-500 px-4 py-2 text-sm font-medium shadow hover:bg-indigo-400"
      >
        {open ? 'Close AI' : 'Open AI'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="w-[22rem] h-[26rem] rounded-2xl border border-white/10 bg-white/10 backdrop-blur p-3 flex flex-col shadow-xl"
          >
            <div className="text-sm font-semibold text-slate-200">CitySage Assistant</div>
            <div className="mt-2 flex-1 overflow-auto space-y-2 pr-1">
              {messages.map((m, i) => (
                <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
                  <span className={`inline-block max-w-[85%] rounded-xl px-3 py-2 text-sm ${m.role === 'user' ? 'bg-indigo-500/30' : 'bg-white/10'}`}>
                    {m.content}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask a question..."
                className="flex-1 rounded-lg bg-white/10 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
              <button onClick={sendMessage} className="rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium hover:bg-indigo-400">Send</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Chatbot

