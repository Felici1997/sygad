import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Download, Printer, Eye, Send, FileText, Unlock, Timer, CheckCircle } from 'lucide-react'
import { Badge, AlertBadge, StatutBadge, CountdownBadge, BarRow, TimelineItem } from '../components/ui'
import { DETAINEES, TIMELINE_EVENTS } from '../data/mockData'
import { calcCountdown, getInitials, formatDate } from '../lib/utils'
import { useToast } from '../hooks/useToast'

const TABS = [
  { id: 'tous',      label: 'Tous',            count: null },
  { id: 'gav',       label: 'Garde à vue',     count: '87' },
  { id: 'depot',     label: 'Mandat de dépôt', count: '41' },
  { id: 'transfert', label: 'Transfert',        count: '12' },
  { id: 'libere',    label: 'Libéré',           count: '2'  },
]

const PAGE_SIZE = 8

export default function Detention() {
  const toast = useToast()
  const [tab, setTab] = useState('tous')
  const [search, setSearch] = useState('')
  const [filterStatut, setFilterStatut] = useState('')
  const [filterLieu, setFilterLieu] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return DETAINEES.filter(d => {
      const matchTab =
        tab === 'tous' ||
        (tab === 'gav'       && d.statut === 'Garde à vue') ||
        (tab === 'depot'     && d.statut === 'Mandat de dépôt') ||
        (tab === 'transfert' && d.alerte === 'TRANSFERT') ||
        (tab === 'libere'    && d.alerte === 'LIBÉRÉ')
      const matchSearch = !search || d.nom.toLowerCase().includes(search.toLowerCase()) || d.id.toLowerCase().includes(search.toLowerCase())
      const matchStatut = !filterStatut || d.alerte === filterStatut
      const matchLieu = !filterLieu || d.commissariat.includes(filterLieu)
      return matchTab && matchSearch && matchStatut && matchLieu
    })
  }, [tab, search, filterStatut, filterLieu])

  const pages = Math.ceil(filtered.length / PAGE_SIZE)
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const changeTab = t => { setTab(t); setPage(1) }

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-8 space-y-8">

      {/* Header */}
      <div className="animate-fade-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
            Module 2 — Suivi automatisé
          </p>
          <h1 className="font-display font-black text-2xl tracking-tight" style={{ color: '#001a38' }}>Suivi de la Détention</h1>
          <p style={{ fontSize: 13, color: '#747781', marginTop: 4 }}>Registre central des gardes à vue, mandats de dépôt et transferts</p>
        </div>
        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="font-display font-black text-3xl" style={{ color: '#001a38' }}>142</p>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>En détention</p>
          </div>
          <div style={{ width: 1, height: 40, background: '#e1e3e4' }} />
          <div className="text-right">
            <p className="font-display font-black text-3xl" style={{ color: '#ba1a1a' }}>8</p>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#ba1a1a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Alertes critiques</p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="animate-fade-up-2 grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: 'Délai moyen GAV', value: '34.2 h', badge: '−12% cible', bv: 'warn', color: '#1f477b', icon: Timer },
          { label: 'Dépassements', value: '5 dossiers', badge: 'URGENT', bv: 'danger', color: '#ba1a1a', icon: Timer, borderLeft: '#ba1a1a' },
          { label: 'Transferts en attente', value: '12', badge: 'Parquet notifié', bv: 'info', color: '#001a38', icon: Send },
          { label: 'Conformité légale', value: '94.8%', badge: 'Optimal', bv: 'ok', color: '#1e6b3c', icon: CheckCircle },
        ].map(k => (
          <div key={k.label} className="card p-5 flex gap-4 items-center" style={k.borderLeft ? { borderLeft: `3px solid ${k.borderLeft}` } : {}}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: k.color + '18' }}>
              <k.icon size={22} color={k.color} />
            </div>
            <div>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{k.label}</p>
              <p className="font-display font-black text-2xl" style={{ color: k.color === '#ba1a1a' ? '#ba1a1a' : '#001a38' }}>{k.value}</p>
              <Badge variant={k.bv} className="mt-1">{k.badge}</Badge>
            </div>
          </div>
        ))}
      </div>

      {/* Filters + Tabs */}
      <div className="animate-fade-up-3 card px-6 pt-4 pb-0">
        <div className="flex flex-wrap items-center gap-4 justify-between pb-4" style={{ borderBottom: '1px solid #e1e3e4' }}>
          {/* Search */}
          <div className="relative flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: '#f8f9fa', border: '1px solid #e1e3e4', minWidth: 260 }}>
            <Search size={14} color="#747781" />
            <input
              type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Matricule, nom, commissariat…"
              className="border-none bg-transparent text-xs focus:outline-none w-full"
              style={{ color: '#001a38' }}
            />
          </div>
          <div className="flex gap-2 items-center flex-wrap">
            <select value={filterStatut} onChange={e => { setFilterStatut(e.target.value); setPage(1) }}
              className="text-xs rounded-lg px-3 py-2 focus:outline-none"
              style={{ border: '1px solid #e1e3e4', background: 'white', color: '#001a38' }}>
              <option value="">Tous les statuts</option>
              <option value="CRITIQUE">Critique</option>
              <option value="IMMINENT">Imminent</option>
              <option value="NORMAL">Normal</option>
              <option value="TRANSFERT">Transfert</option>
              <option value="LIBÉRÉ">Libéré</option>
            </select>
            <select value={filterLieu} onChange={e => { setFilterLieu(e.target.value); setPage(1) }}
              className="text-xs rounded-lg px-3 py-2 focus:outline-none"
              style={{ border: '1px solid #e1e3e4', background: 'white', color: '#001a38' }}>
              <option value="">Tous les lieux</option>
              <option value="Central">Commissariat Central</option>
              <option value="Ouenzé">Ouenzé</option>
              <option value="Bacongo">Bacongo</option>
              <option value="Moungali">Moungali</option>
              <option value="Poto-Poto">Poto-Poto</option>
            </select>
            <button onClick={() => toast('Export PDF en cours de génération…')}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors hover:bg-surface"
              style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
              <Download size={14} />Export PDF
            </button>
            <button onClick={() => toast('Impression du registre…')}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors hover:bg-surface"
              style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
              <Printer size={14} />Registre
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="flex items-center gap-0 -mb-px">
          {TABS.map(t => (
            <button key={t.id} onClick={() => changeTab(t.id)}
              className="text-xs font-black uppercase tracking-widest px-4 py-3 transition-colors"
              style={{
                borderBottom: tab === t.id ? '2px solid #001a38' : '2px solid transparent',
                color: tab === t.id ? '#001a38' : '#747781',
                letterSpacing: '0.07em',
              }}>
              {t.label}
              {t.count && (
                <span className="badge ml-1" style={{ fontSize: 9, background: '#e1e3e4', color: '#43474f' }}>{t.count}</span>
              )}
              {t.id === 'tous' && (
                <span className="badge ml-1" style={{ fontSize: 9, background: '#e1e3e4', color: '#43474f' }}>{filtered.length}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="animate-fade-up-4 card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ background: '#f0f2f5', borderBottom: '1.5px solid #e1e3e4' }}>
                {['Identité / Matricule', 'Commissariat', 'Motif', 'Statut judiciaire', 'Début détention', 'Délai restant', 'Alerte', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3"
                    style={{ fontSize: 10, fontWeight: 800, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr><td colSpan={8} className="px-5 py-10 text-center" style={{ color: '#747781', fontSize: 13 }}>Aucun résultat</td></tr>
              ) : pageData.map(d => {
                const cd = calcCountdown(d.debutDetention, d.statut)
                return (
                  <tr key={d.id} className={`table-row-hover ${d.alerte === 'CRITIQUE' ? 'animate-pulse-critical' : ''}`}
                    style={{ borderBottom: '1px solid #f0f2f5' }}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0"
                          style={{ background: '#e1e3e4', color: '#001a38' }}>
                          {getInitials(d.nom)}
                        </div>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 700, color: '#001a38' }}>{d.nom}</p>
                          <p style={{ fontSize: 10, color: '#747781', fontFamily: 'DM Mono, monospace' }}>{d.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5" style={{ fontSize: 12, color: '#747781' }}>{d.commissariat}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: 12, color: '#001a38' }}>{d.motif}</td>
                    <td className="px-5 py-3.5"><StatutBadge statut={d.statut} /></td>
                    <td className="px-5 py-3.5">
                      <p style={{ fontSize: 12, fontWeight: 500, color: '#001a38' }}>
                        {new Date(d.debutDetention).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                      <p style={{ fontSize: 10, color: '#747781', fontFamily: 'DM Mono, monospace' }}>
                        {new Date(d.debutDetention).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <CountdownBadge level={cd.level} text={cd.text} />
                    </td>
                    <td className="px-5 py-3.5"><AlertBadge alerte={d.alerte} /></td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="row-actions flex items-center justify-end gap-1">
                        <Link to={`/detention/${d.id}`}>
                          <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Voir dossier">
                            <Eye size={16} color="#1f477b" />
                          </button>
                        </Link>
                        <button onClick={() => toast(`Transfert initié pour ${d.id}`)}
                          className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Initier transfert">
                          <Send size={16} color="#747781" />
                        </button>
                        <button onClick={() => toast(`PV généré pour ${d.nom}`)}
                          className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Générer PV">
                          <FileText size={16} color="#747781" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-5 py-3 flex items-center justify-between" style={{ background: '#fafbfc', borderTop: '1px solid #e1e3e4' }}>
          <p style={{ fontSize: 10, color: '#747781' }}>
            Affichage {Math.min((page-1)*PAGE_SIZE+1, filtered.length)}–{Math.min(page*PAGE_SIZE, filtered.length)} sur {filtered.length} détenus
          </p>
          <div className="flex items-center gap-1">
            <button disabled={page === 1} onClick={() => setPage(p => p-1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-xs transition-colors"
              style={{ border: '1px solid #e1e3e4', color: '#001a38', opacity: page === 1 ? 0.3 : 1 }}>‹</button>
            {Array.from({ length: Math.min(pages, 5) }, (_, i) => i+1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-colors"
                style={{ background: p === page ? '#001a38' : 'white', color: p === page ? 'white' : '#001a38', border: '1px solid #e1e3e4' }}>
                {p}
              </button>
            ))}
            <button disabled={page === pages || pages === 0} onClick={() => setPage(p => p+1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-xs transition-colors"
              style={{ border: '1px solid #e1e3e4', color: '#001a38', opacity: page === pages || pages === 0 ? 0.3 : 1 }}>›</button>
          </div>
        </div>
      </div>

      {/* Bottom split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Journal des événements</h3>
            <Badge variant="info">Temps réel</Badge>
          </div>
          <div className="pl-4 relative space-y-0">
            {TIMELINE_EVENTS.map((e, i) => (
              <TimelineItem key={i} event={e} isLast={i === TIMELINE_EVENTS.length - 1} />
            ))}
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Analyse de conformité</h3>
            <Badge variant="ok">OBJ 1 &amp; 5</Badge>
          </div>
          <div className="space-y-4">
            <BarRow label="GAV ≤ 48h (légal)" value="91%" pct={91} color="#1e6b3c" />
            <BarRow label="Dépôt ≤ délai judiciaire" value="78%" pct={78} color="#1f477b" />
            <BarRow label="Notification avocat / famille" value="62%" pct={62} color="#d4815d" />
            <BarRow label="Respect Règles Mandela ONU" value="94.8%" pct={94.8} color="#1e6b3c" />
          </div>
          <div className="mt-5 pt-4 flex justify-end" style={{ borderTop: '1px solid #e1e3e4' }}>
            <button onClick={() => toast('Téléchargement rapport conformité…')}
              className="flex items-center gap-1.5 text-xs font-bold hover:underline" style={{ color: '#1f477b' }}>
              <Download size={14} />Télécharger PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
