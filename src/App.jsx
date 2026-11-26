import './index.css'
import StatusBar from './components/StatusBar'
import MatrixRain from './components/MatrixRain'
import HeroSection from './components/HeroSection'
import WebTerminal from './components/WebTerminal'
import NetworkMonitor from './components/NetworkMonitor'
import SkillMatrix from './components/SkillMatrix'
import StorageWidget from './components/StorageWidget'
import ExperienceTimeline from './components/ExperienceTimeline'
import ProjectsGrid from './components/ProjectsGrid'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-terminal-bg text-slate-200 font-mono scanline">
      <MatrixRain />
      <StatusBar />

      <main className="relative z-10 max-w-7xl mx-auto px-4 pt-14">
        {/* Hero */}
        <HeroSection />

        {/* Terminal */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-slate-600 uppercase tracking-widest">Interactive Terminal</span>
            <div className="flex-1 h-px bg-gradient-to-r from-terminal-border to-transparent"></div>
          </div>
          <WebTerminal />
        </section>

        {/* Dashboard Widgets Grid */}
        <section id="services" className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs text-slate-600 uppercase tracking-widest">System Dashboard & Services</span>
            <div className="flex-1 h-px bg-gradient-to-r from-terminal-border to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1">
              <NetworkMonitor />
            </div>
            <div className="lg:col-span-1">
              <SkillMatrix />
            </div>
            <div className="lg:col-span-1">
              <StorageWidget />
            </div>
          </div>
        </section>

        {/* Experience & Certifications */}
        <section className="mb-12">
          <ExperienceTimeline />
        </section>

        {/* Projects */}
        <section className="mb-12">
          <ProjectsGrid />
        </section>
      </main>

      <Footer />
    </div>
  )
}
