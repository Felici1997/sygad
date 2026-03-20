import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Timer, AlertTriangle, Send, UserCheck, UserPlus, DoorOpen, TrendingUp, TrendingDown, Minus, Download, ChevronRight } from 'lucide-react'
import { Card, Badge, StatCard, BarRow, TimelineItem, AlertBadge, StatutBadge, CountdownBadge } from '../components/ui'
import { DASHBOARD_STATS, DETAINEES, TIMELINE_EVENTS, RAPPORTS } from '../data/mockData'
import { calcCountdown, getInitials, formatDate } from '../lib/utils'
import { useToast } from '../hooks/useToast'

export default function Dashboard() {
  const toast = useToast()
  const criticalDetainees = DETAINEES.filter(d => d.alerte === 'CRITIQUE' || d.alerte === 'IMMINENT')

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-8 space-y-8">
      {/* Header */}
      <div className="animate-fade-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
            Module 4 — Visualisation temps réel
          </p>
          <h1 className="font-display font-black text-2xl tracking-tight" style={{ color: '#001a38' }}>Tableau de bord principal</h1>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="info">Données consolidées</Badge>
          <span style={{ fontSize: 10, color: '#747781', fontFamily: 'DM Mono, monospace' }}>
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Row 1: Hero */}
      <div className="animate-fade-up-2 grid grid-cols-12 gap-6">
        {/* Population carcérale */}
        <div className="col-span-12 lg:col-span-8 card p-7">
          <div className="flex items-start justify-between mb-7">
            <div>
              <h2 className="font-display font-black text-xl leading-none mb-1" style={{ color: '#001a38' }}>Population carcérale</h2>
              <p style={{ fontSize: 12, color: '#747781' }}>Brazzaville &amp; Pointe-Noire — consolidation temps réel</p>
            </div>
            <div className="text-right">
              <p className="font-display font-black text-4xl" style={{ color: '#001a38' }}>
                {DASHBOARD_STATS.totalDetenus.toLocaleString('fr-FR')}
              </p>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Détenus total</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[
              { label: 'Garde à vue', value: DASHBOARD_STATS.gardeAVue, color: '#ba1a1a', pct: 75, trend: '+4.2% / 24h', trendIcon: <TrendingUp size={12} color="#ba1a1a" />, trendColor: '#ba1a1a' },
              { label: 'Dét. préventive', value: DASHBOARD_STATS.detentionPreventive, color: '#1f477b', pct: 58, trend: 'Stable', trendIcon: <Minus size={12} color="#747781" />, trendColor: '#747781' },
              { label: 'Condamnés', value: DASHBOARD_STATS.condamnes, color: '#4c616c', pct: 16, trend: '−1.8% transferts', trendIcon: <TrendingDown size={12} color="#4c616c" />, trendColor: '#4c616c' },
            ].map(stat => (
              <div key={stat.label} className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: stat.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{stat.label}</span>
                </div>
                <p className="font-display font-black text-4xl" style={{ color: '#001a38' }}>
                  {stat.value.toLocaleString('fr-FR')}
                </p>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${stat.pct}%`, background: stat.color }} /></div>
                <div className="flex items-center gap-1" style={{ fontSize: 10, color: stat.trendColor, fontWeight: 600 }}>
                  {stat.trendIcon} {stat.trend}
                </div>
              </div>
            ))}
          </div>
          {/* Sparkline */}
          <div className="mt-6 pt-5" style={{ borderTop: '1px solid #e1e3e4' }}>
            <p style={{ fontSize: 9, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
              Évolution 7 jours — Population totale
            </p>
            <svg viewBox="0 0 420 48" className="w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#001a38" stopOpacity=".12" />
                  <stop offset="100%" stopColor="#001a38" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 38 L60 34 L120 30 L180 26 L240 32 L300 20 L360 14 L420 8 L420 48 L0 48Z" fill="url(#sg)" />
              <path className="animate-draw" d="M0 38 L60 34 L120 30 L180 26 L240 32 L300 20 L360 14 L420 8"
                fill="none" stroke="#001a38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                style={{ strokeDasharray: 200, strokeDashoffset: 200 }} />
              <circle cx="420" cy="8" r="3" fill="#001a38" />
            </svg>
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-5">
          {/* Alerte critique */}
          <div className="flex-1 relative overflow-hidden rounded-xl p-6" style={{ background: '#ba1a1a' }}>
            <div className="absolute -right-6 -bottom-6 opacity-10">
              <AlertTriangle size={120} color="white" fill="white" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={16} color="rgba(255,255,255,.8)" />
                <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Alerte délais légaux
                </p>
              </div>
              <p className="font-display font-black text-6xl text-white leading-none mb-2">{DASHBOARD_STATS.alertesCritiques}</p>
              <p style={{ color: 'rgba(255,255,255,.75)', fontSize: 12, lineHeight: 1.5, marginBottom: 20 }}>
                GAV dont le délai légal expire dans moins de 2 heures.
              </p>
              <Link to="/detention">
                <button className="w-full py-2.5 rounded-lg text-xs font-black uppercase tracking-wide transition-opacity hover:opacity-90"
                  style={{ background: 'rgba(255,255,255,.18)', color: '#fff', border: '1.5px solid rgba(255,255,255,.35)' }}>
                  Intervenir maintenant
                </button>
              </Link>
            </div>
          </div>
          {/* Conformité */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Conformité Mandela</p>
              <Badge variant="ok">ONU</Badge>
            </div>
            <div className="flex items-end gap-2">
              <p className="font-display font-black text-3xl" style={{ color: '#001a38' }}>
                {DASHBOARD_STATS.conformiteMandela}<span style={{ fontSize: 14, fontWeight: 400, color: '#747781' }}>%</span>
              </p>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#1e6b3c', marginBottom: 4 }}>↑ Optimal</p>
            </div>
            <div className="bar-track mt-3"><div className="bar-fill" style={{ width: `${DASHBOARD_STATS.conformiteMandela}%`, background: '#1e6b3c' }} /></div>
            <p style={{ fontSize: 9, color: '#747781', marginTop: 8 }}>Dossiers conformes aux règles ONU &amp; droit congolais</p>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="animate-fade-up-3 grid grid-cols-2 md:grid-cols-4 gap-5">
        <StatCard label="Délai moyen GAV" value={`${DASHBOARD_STATS.delaiMoyenGAV}h`} badge="−12% cible" badgeVariant="warn" icon={Timer} accentColor="#d5e3ff" />
        <StatCard label="Taux déferrement" value={`${DASHBOARD_STATS.tauxDeferrement}%`} badge="+5% vs M-1" badgeVariant="ok" icon={Send} accentColor="#1f477b" />
        <StatCard label="Arrestations / 24h" value={DASHBOARD_STATS.arrestations24h} badge="+11 vs hier" badgeVariant="warn" icon={UserPlus} accentColor="#c8a96e" />
        <StatCard label="Libérations / 24h" value={DASHBOARD_STATS.liberations24h} badge="Stable" badgeVariant="info" icon={DoorOpen} accentColor="#1e6b3c" />
      </div>

      {/* Tri-panel */}
      <div className="animate-fade-up-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Perf. procédurale */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Perf. procédurale</h3>
          </div>
          <div className="space-y-4">
            <BarRow label="Délai moyen GAV" value="34.2 h" pct={68} color="#ba1a1a" />
            <BarRow label="Taux déferrement" value="68%" pct={68} color="#1f477b" />
            <BarRow label="Dossiers conformes" value="94.8%" pct={94.8} color="#1e6b3c" />
            <BarRow label="Enregistrement num." value="89%" pct={89} color="#c8a96e" />
          </div>
          <div className="mt-5 pt-4 space-y-2" style={{ borderTop: '1px solid #e1e3e4' }}>
            <p style={{ fontSize: 9, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>Objectifs stratégiques</p>
            {[
              { ok: true, label: 'OBJ 2 — 100% numérique' },
              { ok: true, label: 'OBJ 5 — Conformité ONU' },
              { ok: false, label: 'OBJ 1 — Délais légaux (−80%)' },
              { ok: true, label: 'OBJ 3 — Accès Parquet temps réel' },
            ].map(o => (
              <div key={o.label} className="flex items-center gap-2 text-xs">
                <span style={{ fontSize: 14 }}>{o.ok ? '✅' : '⏳'}</span>
                <span style={{ color: '#001a38', opacity: 0.8 }}>{o.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut juridiction */}
        <div className="card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Répartition juridiction</h3>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center gap-5">
            <div className="relative w-32 h-32 rounded-full flex items-center justify-center"
              style={{ background: 'conic-gradient(#001a38 0% 62%, #4c616c 62% 90%, #cfe6f2 90% 100%)' }}>
              <div className="absolute inset-0 rounded-full flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white flex flex-col items-center justify-center">
                  <p className="font-display font-black text-sm" style={{ color: '#001a38', lineHeight: 1.1 }}>BZV</p>
                  <p style={{ fontSize: 9, fontWeight: 700, color: '#747781' }}>62%</p>
                </div>
              </div>
            </div>
            <div className="w-full space-y-2">
              {DASHBOARD_STATS.juridictions.map(j => (
                <div key={j.nom} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{
                      background: j.nom === 'Brazzaville' ? '#001a38' : j.nom === 'Pointe-Noire' ? '#4c616c' : '#cfe6f2'
                    }} />
                    <span style={{ color: '#001a38' }}>{j.nom}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{j.count.toLocaleString('fr-FR')}</span>
                    <Badge variant="grey" style={{ fontSize: 9 }}>{j.pct}%</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rapports */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Rapports automatisés</h3>
            <button onClick={() => toast('Génération du rapport en cours…')}
              style={{ fontSize: 10, fontWeight: 700, color: '#1f477b', border: '1px solid #d5e3ff', padding: '4px 10px', borderRadius: 8 }}>
              + Générer
            </button>
          </div>
          <div className="space-y-2">
            {RAPPORTS.map(r => (
              <div key={r.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface transition-colors"
                style={r.isNew ? { background: '#f8f9fa', borderLeft: '2px solid #001a38' } : {}}>
                <span style={{ fontSize: 18 }}>📄</span>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: 12, fontWeight: 700, color: '#001a38' }} className="truncate">{r.titre}</p>
                  <p style={{ fontSize: 10, color: '#747781' }}>{r.date}</p>
                </div>
                <button onClick={() => toast('Téléchargement du rapport…')}>
                  <Download size={16} color="#747781" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4" style={{ borderTop: '1px solid #e1e3e4' }}>
            <Link to="/documents" className="flex items-center gap-2 text-xs font-bold hover:underline" style={{ color: '#1f477b' }}>
              <span>📁</span> Accéder à la gestion documentaire
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Alertes critiques */}
      <div className="animate-fade-up">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display font-black text-lg tracking-tight" style={{ color: '#001a38' }}>Alertes critiques — Garde à vue</h2>
            <Badge variant="danger">HAUTE PRIORITÉ</Badge>
            <Badge variant="warn">42 cas actifs</Badge>
          </div>
          <Link to="/detention">
            <button style={{ fontSize: 10, fontWeight: 700, color: '#001a38', border: '1px solid #e1e3e4', padding: '6px 12px', borderRadius: 8 }}
              className="hover:bg-white transition-colors">
              Voir tous les dossiers
            </button>
          </Link>
        </div>
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr style={{ background: '#f0f2f5', borderBottom: '1.5px solid #e1e3e4' }}>
                  {['Matricule', 'Identité', 'Localisation', 'Motif', 'Début GAV', 'Temps restant', 'Statut', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-3" style={{ fontSize: 10, fontWeight: 800, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody style={{ borderTop: '1px solid transparent' }}>
                {DETAINEES.slice(0, 5).map(d => {
                  const cd = calcCountdown(d.debutDetention, d.statut)
                  const isCrit = d.alerte === 'CRITIQUE'
                  return (
                    <tr key={d.id} className={`table-row-hover ${isCrit ? 'animate-pulse-critical' : ''}`}
                      style={{ borderBottom: '1px solid #f0f2f5' }}>
                      <td className="px-5 py-3.5" style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, fontWeight: 700, color: '#001a38' }}>{d.id}</td>
                      <td className="px-5 py-3.5" style={{ fontSize: 12, fontWeight: 600, color: '#001a38' }}>{d.nom}</td>
                      <td className="px-5 py-3.5" style={{ fontSize: 12, color: '#747781' }}>{d.commissariat}</td>
                      <td className="px-5 py-3.5"><Badge variant="info">{d.motif}</Badge></td>
                      <td className="px-5 py-3.5" style={{ fontSize: 12, color: '#747781', fontFamily: 'DM Mono, monospace' }}>
                        {new Date(d.debutDetention).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}
                      </td>
                      <td className="px-5 py-3.5">
                        <CountdownBadge level={cd.level} text={cd.text} />
                      </td>
                      <td className="px-5 py-3.5"><AlertBadge alerte={d.alerte} /></td>
                      <td className="px-5 py-3.5 text-right">
                        <Link to={`/detention/${d.id}`}>
                          <button style={{ fontSize: 10, fontWeight: 800, color: '#1f477b' }} className="hover:underline row-actions">
                            VOIR DOSSIER
                          </button>
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 flex items-center justify-between" style={{ background: '#fafbfc', borderTop: '1px solid #e1e3e4', fontSize: 10, color: '#747781' }}>
            <span>Affichage 5 / 42 alertes actives</span>
            <Link to="/detention" className="font-bold hover:underline" style={{ color: '#1f477b' }}>Voir toutes les alertes →</Link>
          </div>
        </div>
      </div>

      {/* Bottom split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Journal des événements</h3>
            <Badge variant="info">Temps réel</Badge>
          </div>
          <div className="space-y-0 pl-4 relative">
            {TIMELINE_EVENTS.map((e, i) => (
              <TimelineItem key={i} event={e} isLast={i === TIMELINE_EVENTS.length - 1} />
            ))}
          </div>
        </div>
        {/* Conformité */}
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
        </div>
      </div>
    </div>
  )
}
