import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import NewArrestModal from '../modals/NewArrestModal'

export default function AppLayout({ children }) {
  const [showNewArrest, setShowNewArrest] = useState(false)

  return (
    <div className="min-h-screen">
      <Sidebar onNewArrest={() => setShowNewArrest(true)} />
      <Topbar />
      <main className="ml-60 pt-14 min-h-screen pb-12">
        {children}
      </main>
      <footer className="ml-60 px-8 py-4 flex flex-wrap gap-4 justify-between"
        style={{ borderTop: '1px solid #e1e3e4', fontSize: 9, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        <span>SYGAD — Système de Gestion des Arrestations et Détenus</span>
        <span>© 2024 Police Nationale du Congo — Unité Digitale</span>
        <span>Version 4.2.1 (PWA)</span>
      </footer>
      {showNewArrest && <NewArrestModal onClose={() => setShowNewArrest(false)} />}
    </div>
  )
}
