import { useState, useEffect } from 'react'
import { Wifi, Activity, Clock, Signal } from 'lucide-react'

export default function StatusBar() {
  const [time, setTime] = useState(new Date())
  const [uptime, setUptime] = useState(0)
  const [ping, setPing] = useState(12)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
      setUptime(prev => prev + 1)
      setPing(Math.floor(Math.random() * 15) + 5)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatUptime = (seconds) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: false })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-terminal border-b border-terminal-border">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-xs">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-matrix">
            <Activity size={12} className="animate-pulse" />
            <span className="font-semibold">root@portfolio</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
            <Wifi size={12} />
            <span>192.168.1.42</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-slate-400">
            <Signal size={12} />
            <span>ping: <span className={`${ping < 10 ? 'text-terminal-green' : 'text-terminal-amber'}`}>{ping}ms</span></span>
          </div>
        </div>

        {/* Center */}
        <div className="hidden lg:flex items-center gap-4">
          <span className="text-slate-500">uptime: <span className="text-terminal-cyan">{formatUptime(uptime)}</span></span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-500">load: <span className="text-terminal-amber">0.42 0.38 0.35</span></span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-terminal-green"></span>
            </span>
            <span className="text-terminal-green font-semibold text-[10px] uppercase tracking-wider">Online</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Clock size={12} />
            <span className="tabular-nums">{formatTime(time)}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
