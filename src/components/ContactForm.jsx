import { useState } from 'react'
import { Send, Terminal, Copy, Check } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const curlCommand = `curl -X POST https://api.portfolio.dev/contact \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "${form.name || '<your-name>'}",
    "email": "${form.email || '<your-email>'}",
    "message": "${form.message || '<your-message>'}"
  }'`

  const handleCopy = () => {
    navigator.clipboard.writeText(curlCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <div>
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <Terminal size={18} className="text-terminal-cyan" />
        <h2 className="text-lg text-terminal-cyan font-bold tracking-wider uppercase">
          Contact / Ping Me
        </h2>
        <div className="flex-1 h-px bg-terminal-border"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="glass-terminal rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-terminal-surface/80 border-b border-terminal-border">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-terminal-red"></div>
                <div className="w-3 h-3 rounded-full bg-terminal-amber"></div>
                <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
              </div>
              <span className="text-xs text-slate-500 ml-2">payload-builder</span>
            </div>
            <Send size={14} className="text-terminal-cyan" />
          </div>

          <form onSubmit={handleSubmit} className="p-4 space-y-4">
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                <span className="text-terminal-amber">$</span> NAME
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-terminal-bg/50 border border-terminal-border rounded px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-matrix/50 transition-colors"
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                <span className="text-terminal-amber">$</span> EMAIL
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-terminal-bg/50 border border-terminal-border rounded px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-matrix/50 transition-colors"
                placeholder="john@example.com"
                required
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                <span className="text-terminal-amber">$</span> MESSAGE
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full bg-terminal-bg/50 border border-terminal-border rounded px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-matrix/50 transition-colors resize-none"
                placeholder="Hello, I'd like to discuss a project..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={sent}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-bold transition-all duration-300 ${
                sent
                  ? 'bg-terminal-green/20 text-terminal-green border border-terminal-green/30'
                  : 'bg-matrix/10 text-matrix border border-matrix/30 hover:bg-matrix/20 hover:border-matrix/50'
              }`}
            >
              {sent ? (
                <>
                  <Check size={14} />
                  <span>200 OK — Message Sent!</span>
                </>
              ) : (
                <>
                  <Send size={14} />
                  <span>POST /api/contact</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* cURL preview */}
        <div className="glass-terminal rounded-lg overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-terminal-surface/80 border-b border-terminal-border">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-terminal-red"></div>
                <div className="w-3 h-3 rounded-full bg-terminal-amber"></div>
                <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
              </div>
              <span className="text-xs text-slate-500 ml-2">cURL Preview</span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-matrix transition-colors"
            >
              {copied ? <Check size={12} className="text-terminal-green" /> : <Copy size={12} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="p-4">
            <pre className="text-xs text-slate-400 whitespace-pre-wrap leading-relaxed">
              <span className="text-terminal-cyan">$</span>{' '}
              <span className="text-terminal-green">curl</span> -X{' '}
              <span className="text-terminal-amber">POST</span>{' '}
              <span className="text-slate-300">https://api.portfolio.dev/contact</span> \{'\n'}
              {'  '}-H <span className="text-matrix">"Content-Type: application/json"</span> \{'\n'}
              {'  '}-d <span className="text-matrix">'{`{`}</span>{'\n'}
              {'    '}<span className="text-terminal-cyan">"name"</span>: <span className="text-terminal-amber">"{form.name || '<your-name>'}"</span>,{'\n'}
              {'    '}<span className="text-terminal-cyan">"email"</span>: <span className="text-terminal-amber">"{form.email || '<your-email>'}"</span>,{'\n'}
              {'    '}<span className="text-terminal-cyan">"message"</span>: <span className="text-terminal-amber">"{form.message || '<your-message>'}"</span>{'\n'}
              {'  '}<span className="text-matrix">{`}`}'</span>
            </pre>

            <div className="mt-4 pt-4 border-t border-terminal-border">
              <div className="text-xs text-slate-600 space-y-1">
                <div><span className="text-slate-500">Expected Response:</span></div>
                <pre className="text-terminal-green">
{`{
  "status": 200,
  "message": "OK",
  "data": "Message received successfully"
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
