import { useState, useEffect } from 'react'
import { Search, Bell, HelpCircle } from 'lucide-react'

export default function Topbar({ title, subtitle }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header
      className="fixed top-0 left-60 right-0 h-14 z-30 flex items-center justify-between px-8"
      style={{
        background: 'rgba(248,249,250,.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,.6)',
      }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="animate-live" style={{ width: 7, height: 7, borderRadius: '50%', background: '#1e6b3c', display: 'inline-block' }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: '#1e6b3c', letterSpacing: '0.08em' }} className="uppercase">
            Système en ligne
          </span>
        </div>
        <div style={{ width: 1, height: 12, background: '#e1e3e4', margin: '0 4px' }} />
        <span style={{ fontSize: 11, color: '#747781', fontFamily: 'DM Mono, monospace' }}>
          {time.toLocaleTimeString('fr-FR')}
        </span>
        <span style={{ fontSize: 10, color: '#747781' }}>Brazzaville, CG</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex items-center gap-2 bg-white rounded-lg px-3 py-1.5" style={{ border: '1px solid #e1e3e4' }}>
          <Search size={14} color="#747781" />
          <input
            type="text"
            placeholder="Matricule, nom, commissariat…"
            className="border-none bg-transparent text-xs focus:ring-0 focus:outline-none w-52"
            style={{ color: '#001a38' }}
          />
        </div>
        <button className="relative p-2 rounded-lg hover:bg-white transition-colors">
          <Bell size={18} color="#747781" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#ba1a1a', border: '2px solid #f0f2f5' }} />
        </button>
        <button className="p-2 rounded-lg hover:bg-white transition-colors">
          <HelpCircle size={18} color="#747781" />
        </button>
      </div>
    </header>
  )
}
