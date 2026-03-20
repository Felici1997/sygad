import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Gavel, LockKeyhole, FileText, BarChart2,
  Shield, Archive, Settings, LogOut, Plus, Users, Send
} from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', icon: LayoutDashboard, label: 'Tableau de bord' },
  { to: '/arrestations', icon: Gavel, label: 'Arrestations', badge: '87' },
  { to: '/detention', icon: LockKeyhole, label: 'Détention', badge: '8', badgeType: 'danger' },
  { to: '/documents', icon: FileText, label: 'Documents' },
  { to: '/scelles', icon: Archive, label: 'Inventaire Scellés' },
  { to: '/auditions', icon: Users, label: 'Auditions' },
  { to: '/parquet', icon: Send, label: 'Parquet / Transfert' },
  { to: '/statistiques', icon: BarChart2, label: 'Statistiques' },
]

const ADMIN_ITEMS = [
  { to: '/parametres', icon: Settings, label: 'Paramètres' },
]

export default function Sidebar({ onNewArrest }) {
  const location = useLocation()

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 z-40 flex flex-col" style={{ background: '#001a38' }}>
      {/* Logo */}
      <div className="px-5 pt-6 pb-5" style={{ borderBottom: '1px solid rgba(255,255,255,.1)' }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="relative w-8 h-8 flex-shrink-0">
            <div className="animate-ping-soft absolute inset-0 rounded-full bg-accent opacity-30" />
            <div className="relative w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#c8a96e' }}>
              <Shield size={14} color="white" fill="white" />
            </div>
          </div>
          <div>
            <p className="text-white font-display font-black text-lg leading-none">SYGAD</p>
            <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 9, fontWeight: 600, letterSpacing: '0.1em' }} className="uppercase">Police Nationale</p>
          </div>
        </div>
        <p style={{ color: 'rgba(255,255,255,.25)', fontSize: 9, letterSpacing: '0.1em', marginTop: 8 }} className="uppercase font-bold">
          République du Congo
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        <p style={{ color: 'rgba(255,255,255,.3)', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', paddingLeft: 8, paddingBottom: 8 }} className="uppercase">
          Navigation
        </p>
        {NAV_ITEMS.map(({ to, icon: Icon, label, badge, badgeType }) => {
          const active = location.pathname === to
          return (
            <Link key={to} to={to} className={`sidebar-link ${active ? 'active' : ''}`}>
              <Icon size={18} style={{ flexShrink: 0 }} />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="badge" style={{
                  fontSize: 9,
                  background: badgeType === 'danger' ? '#ffdad6' : 'rgba(255,255,255,.15)',
                  color: badgeType === 'danger' ? '#93000a' : 'rgba(255,255,255,.7)',
                }}>
                  {badge}
                </span>
              )}
            </Link>
          )
        })}

        <div className="pt-4">
          <p style={{ color: 'rgba(255,255,255,.3)', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', paddingLeft: 8, paddingBottom: 8 }} className="uppercase">
            Administration
          </p>
          {ADMIN_ITEMS.map(({ to, icon: Icon, label }) => (
            <Link key={to} to={to} className={`sidebar-link ${location.pathname === to ? 'active' : ''}`}>
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* CTA + user */}
      <div className="px-4 pb-5">
        <button
          onClick={onNewArrest}
          className="w-full py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #c8a96e, #a07c45)', color: '#001a38' }}
        >
          <Plus size={16} />
          Nouvelle arrestation
        </button>
        <div className="mt-4 flex items-center gap-3 px-1">
          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(200,169,110,.2)', border: '1px solid rgba(200,169,110,.3)' }}>
            <span style={{ fontSize: 16 }}>👤</span>
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-bold truncate">Cdt. MAKOSSO</p>
            <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 10 }} className="truncate">Superviseur Zone A</p>
          </div>
          <button className="ml-auto" style={{ color: 'rgba(255,255,255,.3)' }}>
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
