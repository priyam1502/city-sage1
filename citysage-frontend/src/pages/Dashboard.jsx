import React, { useEffect, useState } from 'react'
import WidgetCard from '../components/WidgetCard'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import MapSection from '../components/MapSection'
import { getTraffic, getAir, getEnergy, getWater, getSafety } from '../lib/api'

const energyData = [
  { time: '08:00', demand: 320, supply: 300 },
  { time: '10:00', demand: 340, supply: 320 },
  { time: '12:00', demand: 380, supply: 360 },
  { time: '14:00', demand: 420, supply: 400 },
  { time: '16:00', demand: 460, supply: 430 },
  { time: '18:00', demand: 500, supply: 470 },
]

function Dashboard() {
  const [traffic, setTraffic] = useState(null)
  const [air, setAir] = useState(null)
  const [energy, setEnergy] = useState(energyData)
  const [water, setWater] = useState(null)
  const [safety, setSafety] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let canceled = false
    async function load() {
      try {
        const [t, a, e, w, s] = await Promise.all([
          getTraffic(),
          getAir(),
          getEnergy(),
          getWater(),
          getSafety(),
        ])
        if (canceled) return
        setTraffic(t)
        setAir(a)
        setEnergy(e.series)
        setWater(w)
        setSafety(s)
      } finally {
        if (!canceled) setLoading(false)
      }
    }
    load()
    return () => {
      canceled = true
    }
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <WidgetCard title="Traffic">
          <div className="text-sm text-slate-300">
            {traffic ? `Central congestion: ${Math.round(traffic.zones[0].congestion * 100)}%` : 'Loading...'}
          </div>
        </WidgetCard>
        <WidgetCard title="Air Quality">
          <div className="text-sm text-slate-300">{air ? `AQI ${air.aqi} (${air.category})` : 'Loading...'}</div>
        </WidgetCard>
        <WidgetCard title="Water Supply">
          <div className="text-sm text-slate-300">
            {water ? `Consumption: ${(water.consumptionLiters / 1_000_000).toFixed(1)}M L` : 'Loading...'}
          </div>
        </WidgetCard>
        <WidgetCard title="Safety & Alerts">
          <div className="text-sm text-slate-300">{safety ? 'No active incidents' : 'Loading...'}</div>
        </WidgetCard>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <WidgetCard title="Energy Usage" className="xl:col-span-2">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={energy}>
                <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'rgba(2,6,23,0.95)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Line type="monotone" dataKey="demand" stroke="#818cf8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="supply" stroke="#34d399" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </WidgetCard>
        <WidgetCard title="Map">
          <MapSection />
        </WidgetCard>
      </div>
    </div>
  )
}

export default Dashboard

