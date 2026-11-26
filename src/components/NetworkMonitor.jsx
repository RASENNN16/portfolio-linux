import { useState, useEffect } from 'react'
import { Wifi, Activity, ArrowUp, ArrowDown } from 'lucide-react'

function MiniGraph({ data, color }) {
  const max = Math.max(...data, 1)
  return (
    <div className="flex items-end gap-0.5 h-12">
      {data.map((val, i) => (
        <div
          key={i}
          className="w-1.5 rounded-t transition-all duration-300"
          style={{
            height: `${(val / max) * 100}%`,
            backgroundColor: color,
            opacity: 0.4 + (i / data.length) * 0.6,
          }}
        />
      ))}
    </div>
  )
}

export default function NetworkMonitor() {
  const [rxData, setRxData] = useState(Array(20).fill(0))
  const [txData, setTxData] = useState(Array(20).fill(0))
  const [rxSpeed, setRxSpeed] = useState(0)
  const [txSpeed, setTxSpeed] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const newRx = Math.floor(Math.random() * 800 + 200)
      const newTx = Math.floor(Math.random() * 400 + 100)
      setRxSpeed(newRx)
      setTxSpeed(newTx)
      setRxData(prev => [...prev.slice(1), newRx])
      setTxData(prev => [...prev.slice(1), newTx])
    }, 800)
    return () => clearInterval(interval)
  }, [])

  const interfaces = [
    { name: 'eth0', ip: '192.168.1.42', status: 'UP', speed: '1000Mb/s' },
    { name: 'wlan0', ip: '192.168.1.100', status: 'UP', speed: '300Mb/s' },
    { name: 'docker0', ip: '172.17.0.1', status: 'UP', speed: '10000Mb/s' },
    { name: 'tun0', ip: '10.8.0.1', status: 'DOWN', speed: '—' },
  ]

  return (
    <div className="glass-terminal rounded-lg overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-terminal-surface/80 border-b border-terminal-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-terminal-red"></div>
            <div className="w-3 h-3 rounded-full bg-terminal-amber"></div>
            <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
          </div>
          <span className="text-xs text-slate-500 ml-2">Network Monitor</span>
        </div>
        <Activity size={14} className="text-matrix animate-pulse" />
      </div>

      <div className="p-4 space-y-4">
        {/* Traffic Graph */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ArrowDown size={12} className="text-terminal-green" />
              <span className="text-xs text-slate-400">RX (Download)</span>
              <span className="text-xs text-terminal-green ml-auto font-bold">{rxSpeed} KB/s</span>
            </div>
            <MiniGraph data={rxData} color="#22c55e" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ArrowUp size={12} className="text-terminal-cyan" />
              <span className="text-xs text-slate-400">TX (Upload)</span>
              <span className="text-xs text-terminal-cyan ml-auto font-bold">{txSpeed} KB/s</span>
            </div>
            <MiniGraph data={txData} color="#22d3ee" />
          </div>
        </div>

        {/* Interfaces */}
        <div>
          <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Wifi size={12} />
            Interfaces
          </h3>
          <div className="space-y-1.5">
            {interfaces.map((iface) => (
              <div
                key={iface.name}
                className="flex items-center justify-between text-xs px-3 py-1.5 rounded bg-terminal-bg/50"
              >
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${iface.status === 'UP' ? 'bg-terminal-green' : 'bg-terminal-red'}`}></span>
                  <span className="text-terminal-amber font-semibold">{iface.name}</span>
                </div>
                <span className="text-slate-500">{iface.ip}</span>
                <span className="text-slate-600 hidden sm:inline">{iface.speed}</span>
                <span className={`font-bold ${iface.status === 'UP' ? 'text-terminal-green' : 'text-terminal-red'}`}>{iface.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
