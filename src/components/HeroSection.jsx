import { useState, useEffect } from 'react'
import { Terminal, Shield, Cpu, MapPin, Briefcase, Download, Wrench, HardDrive, Network } from 'lucide-react'

function TypingText({ texts, speed = 100, pause = 2000 }) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIndex]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.substring(0, charIndex + 1))
        setCharIndex(prev => prev + 1)

        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pause)
        }
      } else {
        setDisplayText(current.substring(0, charIndex - 1))
        setCharIndex(prev => prev - 1)

        if (charIndex === 0) {
          setIsDeleting(false)
          setTextIndex((prev) => (prev + 1) % texts.length)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, textIndex, texts, speed, pause])

  return (
    <span>
      {displayText}
      <span className="animate-blink text-matrix">|</span>
    </span>
  )
}

export default function HeroSection() {
  const [imageLoaded, setImageLoaded] = useState(false)

  const typingTexts = [
    'Junior Network Technician',
    'Hardware & PC Assembly Specialist',
    'IT Support Technician',
    'MikroTik & LAN Installer',
    'Linux Server Administrator',
    'CCTV & Security Installer',
  ]

  return (
    <section className="relative py-12 md:py-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-matrix/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-terminal-cyan/5 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-64 h-64 bg-terminal-amber/3 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
        {/* Left: Profile Photo */}
        <div className="flex-shrink-0 relative group">
          {/* Outer ring animation */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-matrix via-terminal-cyan to-terminal-amber opacity-25 blur-md group-hover:opacity-50 transition-opacity duration-700 animate-spin" style={{ animationDuration: '8s' }}></div>

          {/* Photo container */}
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-matrix/40 group-hover:border-matrix/70 transition-all duration-500 shadow-xl shadow-matrix/10">
            {/* Foto profil: letakkan foto di folder public/ misal /foto lab.jpg atau /profile.jpg */}
            <img
              src="https://api.dicebear.com/9.x/bottts-neutral/svg?seed=networkTechnician&backgroundColor=0c1017"
              alt="Junior Network Technician"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onLoad={() => setImageLoaded(true)}
            />

            {/* Scanline overlay on photo */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matrix/5 to-terminal-bg/40 pointer-events-none"></div>

            {/* Corner brackets HUD */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-matrix/70"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-matrix/70"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-matrix/70"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-matrix/70"></div>
          </div>

          {/* Status indicator badge */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 glass-terminal rounded-full border border-matrix/30 shadow-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-terminal-green"></span>
            </span>
            <span className="text-[10px] text-terminal-green font-bold uppercase tracking-wider">Available for Work</span>
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex-1 text-center lg:text-left">
          {/* Greeting badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-terminal border border-terminal-border text-xs mb-3">
            <Terminal size={12} className="text-matrix" />
            <span className="text-slate-400">SMK TKJ Graduate • Computer & Network Engineering</span>
          </div>

          {/* Name & Title */}
          <h1 className="text-3xl md:text-5xl font-bold text-slate-100 mb-2 tracking-tight">
            Network & Hardware
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-matrix via-terminal-cyan to-terminal-amber">
              Infrastructure Technician
            </span>
          </h1>

          {/* Typing subtitle */}
          <div className="text-lg md:text-xl text-matrix font-semibold mb-4 h-7">
            <TypingText texts={typingTexts} speed={75} pause={1700} />
          </div>

          {/* Bio from previous portfolio */}
          <p className="text-sm md:text-base text-slate-400 mb-6 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            A Vocational High School graduate specializing in <span className="text-slate-200 font-semibold">Computer and Network Engineering (TKJ)</span>, 
            with practical experience in local area network (LAN) installation, computer hardware assembly & maintenance, 
            CCTV deployment, as well as basic Linux server and cloud hosting management.
          </p>

          {/* Info pills */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <MapPin size={13} className="text-terminal-red" />
              <span>Indonesia 🇮🇩</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Briefcase size={13} className="text-terminal-amber" />
              <span>Open to Full-Time / On-site / Project</span>
            </div>
          </div>

          {/* Quick skill pills */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
            {[
              { icon: Cpu, label: 'Hardware & PC Assembly', color: 'text-matrix' },
              { icon: Network, label: 'MikroTik & LAN Setup', color: 'text-terminal-cyan' },
              { icon: HardDrive, label: 'Debian / Ubuntu Server', color: 'text-terminal-green' },
              { icon: Shield, label: 'CCTV & IP Camera', color: 'text-terminal-amber' },
              { icon: Wrench, label: 'Maintenance & Cabling', color: 'text-slate-300' },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 px-3 py-1.5 glass-terminal rounded-md text-xs border border-terminal-border/80 hover:border-matrix/40 transition-all duration-300"
              >
                <Icon size={13} className={color} />
                <span className="text-slate-300">{label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3">
            <a
              href="#projects"
              className="flex items-center gap-2 px-5 py-2.5 bg-matrix/10 text-matrix border border-matrix/40 rounded-lg text-sm font-semibold hover:bg-matrix/20 hover:border-matrix/60 hover:shadow-lg hover:shadow-matrix/10 transition-all duration-300"
            >
              <HardDrive size={14} />
              View Projects / Experience
            </a>
            <a
              href="#services"
              className="flex items-center gap-2 px-5 py-2.5 bg-terminal-surface/70 text-slate-300 border border-terminal-border rounded-lg text-sm font-semibold hover:text-terminal-cyan hover:border-terminal-cyan/40 transition-all duration-300"
            >
              <Terminal size={14} />
              View Skills & Services
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar based on real previous portfolio */}
      <div className="relative z-10 mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { value: '35+', label: 'PCs Assembled / Configured', sub: 'School Lab & Workstations', color: 'text-matrix' },
          { value: '20+', label: 'Network Nodes Installed', sub: 'UTP / MikroTik Router', color: 'text-terminal-cyan' },
          { value: '15+', label: 'CCTV Nodes Setup', sub: 'IP/Analog & DVR/NVR', color: 'text-terminal-amber' },
          { value: '6 Mos', label: 'Internship Experience', sub: 'Field IT & Industry Training', color: 'text-terminal-green' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="glass-terminal rounded-lg p-4 text-center hover:border-matrix/30 transition-all duration-300 group"
          >
            <div className={`text-2xl md:text-3xl font-bold ${stat.color} group-hover:scale-105 transition-transform duration-300`}>
              {stat.value}
            </div>
            <div className="text-xs text-slate-300 font-semibold mt-1">{stat.label}</div>
            <div className="text-[10px] text-slate-500 mt-0.5">{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
