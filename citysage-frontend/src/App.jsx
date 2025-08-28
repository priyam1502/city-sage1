import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Chatbot from './components/Chatbot'

function App() {
  const [section, setSection] = useState('dashboard')

  function handleSearch(q) {
    console.log('Search:', q)
  }

  return (
    <div className="min-h-screen">
      <Navbar onSearch={handleSearch} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
        <Sidebar current={section} onSelect={setSection} />
        <main className="flex-1">
          <Dashboard />
        </main>
      </div>
      <Chatbot />
    </div>
  )
}

export default App
