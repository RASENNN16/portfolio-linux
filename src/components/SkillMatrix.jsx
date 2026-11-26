import { Server, Shield, Cpu, HardDrive, Network, Wrench, Video, Database } from 'lucide-react'

const services = [
  { name: 'pc-assembly.service', desc: 'PC Assembly & Lab Setup (35+ Units)', status: 'active', sub: 'running', icon: Cpu, uptime: '35 units deployed', color: 'text-matrix' },
  { name: 'lan-cabling.service', desc: 'UTP/STP RJ45 Crimping & Switching', status: 'active', sub: 'running', icon: Network, uptime: 'Cat5e / Cat6 ready', color: 'text-terminal-cyan' },
  { name: 'mikrotik.service', desc: 'MikroTik RouterOS, Winbox & DHCP', status: 'active', sub: 'running', icon: Network, uptime: 'VLAN / Routing up', color: 'text-terminal-green' },
  { name: 'debian-server.service', desc: 'Debian / Ubuntu Local Web Server', status: 'active', sub: 'running', icon: Server, uptime: 'Apache / Nginx up', color: 'text-terminal-cyan' },
  { name: 'cctv-nvr.service', desc: 'CCTV IP Camera & DVR/NVR Mapping', status: 'active', sub: 'running', icon: Video, uptime: '15+ nodes active', color: 'text-terminal-amber' },
  { name: 'hardware-support.service', desc: 'Hardware Maintenance & Thermal Paste', status: 'active', sub: 'running', icon: Wrench, uptime: 'Diagnostic passed', color: 'text-matrix' },
  { name: 'storage-upgrade.service', desc: 'SSD / HDD & RAM Upgrades', status: 'active', sub: 'running', icon: HardDrive, uptime: 'Optimal transfer', color: 'text-terminal-cyan' },
  { name: 'database-web.service', desc: 'MySQL / XAMPP & Basic Web Host', status: 'active', sub: 'running', icon: Database, uptime: 'Port 3306 / 80', color: 'text-terminal-amber' },
]

export default function SkillMatrix() {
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
          <span className="text-xs text-slate-400 ml-2">systemctl status --tkj-services</span>
        </div>
        <Server size={14} className="text-terminal-amber" />
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-3 font-semibold uppercase tracking-wider">
          <span>Technical Competencies</span>
          <span className="text-terminal-green">{services.length} active</span>
        </div>

        <div className="space-y-1">
          {services.map((svc) => {
            const IconComp = svc.icon
            return (
              <div
                key={svc.name}
                className="group flex items-center gap-2.5 px-3 py-2 rounded hover:bg-terminal-bg/80 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-green flex-shrink-0 animate-pulse"></span>
                <IconComp size={14} className={`${svc.color} flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-terminal-amber font-semibold truncate">{svc.name}</span>
                    <span className="text-[11px] text-slate-500 hidden sm:inline">— {svc.desc}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] text-terminal-green font-bold">{svc.status} ({svc.sub})</span>
                  <span className="text-[10px] text-slate-500 hidden lg:inline">[{svc.uptime}]</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
