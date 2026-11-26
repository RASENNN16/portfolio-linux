import { HardDrive, Cpu, Wrench } from 'lucide-react'

const skillMeters = [
  { name: 'PC Assembly & Lab Workstations', used: 95, category: 'Hardware', color: 'bg-matrix' },
  { name: 'UTP RJ45 Cabling (Straight/Cross)', used: 98, category: 'Networking', color: 'bg-terminal-green' },
  { name: 'CCTV & DVR/NVR Recorder Setup', used: 92, category: 'Security', color: 'bg-terminal-amber' },
  { name: 'MikroTik RouterOS / Winbox', used: 88, category: 'Networking', color: 'bg-terminal-cyan' },
  { name: 'Debian / Ubuntu Server (LAMP)', used: 85, category: 'Server', color: 'bg-terminal-cyan' },
  { name: 'Hardware Diagnostic & Repaste', used: 90, category: 'Maintenance', color: 'bg-matrix' },
  { name: 'Storage (SSD/HDD) & RAM Upgrade', used: 92, category: 'Hardware', color: 'bg-terminal-green' },
  { name: 'HTML / CSS / Basic PHP & MySQL', used: 80, category: 'Web & DB', color: 'bg-terminal-amber' },
]

export default function StorageWidget() {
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
          <span className="text-xs text-slate-400 ml-2">df -h / Tech Proficiency</span>
        </div>
        <HardDrive size={14} className="text-terminal-cyan" />
      </div>

      <div className="p-4">
        {/* Lab hardware quick stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-terminal-bg/60 rounded p-3 border border-terminal-border">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Cpu size={12} className="text-matrix" />
              <span>Lab Deployments</span>
            </div>
            <div className="text-lg text-matrix font-bold">35+ Units</div>
            <div className="text-[10px] text-slate-500 mt-0.5">PC Workstations setup</div>
          </div>
          <div className="bg-terminal-bg/60 rounded p-3 border border-terminal-border">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Wrench size={12} className="text-terminal-cyan" />
              <span>Field Experience</span>
            </div>
            <div className="text-lg text-terminal-cyan font-bold">6 Months</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Industry IT Internship</div>
          </div>
        </div>

        {/* Tech stack bars */}
        <div className="text-xs text-slate-400 mb-3 font-semibold uppercase tracking-wider flex items-center justify-between">
          <span>Skill Competency Level</span>
          <span className="text-slate-500">Curriculum & Field</span>
        </div>

        <div className="space-y-2.5">
          {skillMeters.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 truncate">{item.name}</span>
                <span className="text-slate-400 font-semibold">{item.used}%</span>
              </div>
              <div className="w-full h-1.5 bg-terminal-border rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${item.used}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
