import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// Dummy data generators
const now = () => new Date().toISOString()

app.get('/api/traffic', (req, res) => {
  res.json({
    updatedAt: now(),
    zones: [
      { zone: 'Central', congestion: 0.62 },
      { zone: 'North', congestion: 0.34 },
      { zone: 'East', congestion: 0.51 },
      { zone: 'West', congestion: 0.28 }
    ]
  })
})

app.get('/api/air', (req, res) => {
  res.json({ updatedAt: now(), aqi: 72, category: 'Moderate' })
})

app.get('/api/energy', (req, res) => {
  const series = Array.from({ length: 10 }).map((_, i) => ({
    time: `${8 + i}:00`,
    demand: 300 + i * 20 + (i % 2 ? 10 : 0),
    supply: 290 + i * 18
  }))
  res.json({ updatedAt: now(), series })
})

app.get('/api/water', (req, res) => {
  res.json({ updatedAt: now(), consumptionLiters: 2100000, alerts: [] })
})

app.get('/api/safety', (req, res) => {
  res.json({ updatedAt: now(), incidents: [] })
})

app.post('/api/chat', (req, res) => {
  const message = (req.body?.message || '').toLowerCase()
  let reply = "I'm here to help. Try asking about traffic, air, or energy."
  if (message.includes('pollution') || message.includes('aqi')) reply = 'AQI in Zone 5 is 72 (Moderate).'
  if (message.includes('traffic')) reply = 'Traffic near Central Road: moderate congestion with average speed 28 km/h.'
  if (message.includes('energy')) reply = 'Current power demand is 500 MW, supply at 470 MW.'
  res.json({ reply, ts: now() })
})

const PORT = process.env.PORT || 5050
app.listen(PORT, () => {
  console.log(`CitySage backend running on http://localhost:${PORT}`)
})

