// Inventaire des Scellés
import { useState } from 'react'
import { Eye, History, Edit, Download, Grid, List, AlertTriangle } from 'lucide-react'
import { Badge, Card } from '../components/ui'
import { SCELLES } from '../data/mockData'
import { useToast } from '../hooks/useToast'

const CHAINE = [
  { date: '12 OCT 2023 - 14:20', titre: 'Mise sous scellé au dépôt', detail: 'AGENT: ADJ. NGOUABI', color: '#001a38', done: true },
  { date: '14 OCT 2023 - 09:15', titre: 'Transfert vers Laboratoire', detail: 'MOTIF: EXPERTISE BALISTIQUE', color: '#d4815d', done: true },
  { date: null, titre: 'Laboratoire National de Police Scientifique', detail: 'En attente de réception…', color: '#e1e3e4', done: false },
]

export function InvScelles() {
  const toast = useToast()
  const [viewMode, setViewMode] = useState('list')

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-8 space-y-8">
      <div className="animate-fade-up">
        <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
          DOSSIER N° 2023-PN-BZV-0492
        </p>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display font-black text-3xl tracking-tight" style={{ color: '#001a38' }}>
              Inventaire des Scellés : Affaire Brazza-Gold
            </h1>
            <p style={{ fontSize: 13, color: '#747781', marginTop: 6 }}>
              Gestion souveraine des pièces à conviction sous protocole de haute sécurité. Traçabilité complète de la chaîne de possession.
            </p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => toast('Impression du registre…')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-colors hover:bg-white"
              style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
              🖨 Imprimer le Registre
            </button>
            <button onClick={() => toast('Ajout d\'un nouveau scellé…')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-white hover:opacity-90"
              style={{ background: '#001a38' }}>
              + Nouveau Scellé
            </button>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="animate-fade-up-2 grid grid-cols-4 gap-px" style={{ background: '#e1e3e4', borderRadius: 12, overflow: 'hidden' }}>
        {[
          { label: 'Sous scellé', value: '24', color: '#001a38' },
          { label: 'En expertise', value: '08', color: '#d4815d' },
          { label: 'Restitués', value: '03', color: '#1f477b' },
          { label: 'Détruits', value: '01', color: '#ba1a1a' },
        ].map(s => (
          <div key={s.label} className="bg-white px-8 py-6">
            <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
              {s.label}
            </p>
            <p className="font-display font-black text-4xl" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="animate-fade-up-3 grid grid-cols-12 gap-6">
        {/* Objets */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#001a38' }}>Objets Répertoriés</h2>
            <div className="flex gap-1">
              <button onClick={() => setViewMode('grid')} className="p-2 rounded-lg" style={{ background: viewMode === 'grid' ? '#001a38' : '#f0f2f5', color: viewMode === 'grid' ? 'white' : '#747781' }}>
                <Grid size={16} />
              </button>
              <button onClick={() => setViewMode('list')} className="p-2 rounded-lg" style={{ background: viewMode === 'list' ? '#001a38' : '#f0f2f5', color: viewMode === 'list' ? 'white' : '#747781' }}>
                <List size={16} />
              </button>
            </div>
          </div>

          {SCELLES.map(s => (
            <div key={s.id} className="card p-0 overflow-hidden flex" style={{ minHeight: 150 }}>
              <div className="w-48 flex-shrink-0 flex flex-col items-center justify-center"
                style={{ background: '#f0f2f5', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 8, left: 8, background: '#001a38', color: 'white', fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 4, fontFamily: 'DM Mono, monospace' }}>
                  PHOTO-REF:{s.ref}
                </div>
                <div className="w-24 h-24 flex items-center justify-center" style={{ fontSize: 48 }}>
                  {s.nom.includes('Montre') ? '⌚' : '🧪'}
                </div>
              </div>
              <div className="flex-1 p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: '#001a38' }}>{s.nom}</h3>
                  <Badge variant={s.statut === 'SOUS SCELLÉ' ? 'navy' : 'warn'}>{s.statut}</Badge>
                </div>
                <p style={{ fontSize: 11, fontFamily: 'DM Mono, monospace', color: '#1f477b', marginBottom: 8 }}>N° Scellé : {s.id}</p>
                <p style={{ fontSize: 12, color: '#747781', lineHeight: 1.5, marginBottom: 10 }}>{s.description}</p>
                <div className="flex items-center gap-4 text-xs" style={{ color: '#747781' }}>
                  {s.lieu && <span>📍 {s.lieu}</span>}
                  {s.ojp && <span>👤 OPJ: {s.ojp}</span>}
                  {s.priorite && <Badge variant="danger">Priorité {s.priorite}</Badge>}
                </div>
              </div>
              <div className="flex flex-col gap-2 p-3 justify-center" style={{ borderLeft: '1px solid #f0f2f5' }}>
                <button onClick={() => toast('Détails du scellé')} className="p-2 rounded-lg hover:bg-surface"><Eye size={16} color="#747781" /></button>
                <button onClick={() => toast('Historique de la chaîne')} className="p-2 rounded-lg hover:bg-surface"><History size={16} color="#747781" /></button>
                <button onClick={() => toast('Modifier le scellé')} className="p-2 rounded-lg hover:bg-surface"><Edit size={16} color="#747781" /></button>
              </div>
            </div>
          ))}
        </div>

        {/* Right panel */}
        <div className="col-span-12 lg:col-span-4 space-y-5">
          {/* Détails stockage */}
          <div className="card p-5">
            <h3 style={{ fontSize: 13, fontWeight: 800, color: '#001a38', marginBottom: 16 }}>Détails du Stockage</h3>
            <div className="space-y-4">
              {[
                { label: 'Lieu Principal', value: 'Dépôt Central BZV' },
                { label: 'Accès Sécurisé', value: '✅ Actif', valueColor: '#1e6b3c' },
                { label: 'Responsable Dépôt', value: 'Col. MOUSSAKI' },
              ].map(item => (
                <div key={item.label}>
                  <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{item.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: item.valueColor || '#001a38' }}>{item.value}</p>
                </div>
              ))}
            </div>
            <button onClick={() => toast('Bordereau de sortie généré')}
              className="w-full mt-5 py-2.5 rounded-lg text-sm font-bold transition-colors hover:bg-surface"
              style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
              Générer Bordereau de Sortie
            </button>
          </div>

          {/* Chaîne de possession */}
          <div className="card p-5">
            <h3 style={{ fontSize: 13, fontWeight: 800, color: '#001a38', marginBottom: 16 }}>🔗 Chaîne de Possession</h3>
            <div className="space-y-4">
              {CHAINE.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: item.done ? item.color : '#f0f2f5' }}>
                    {item.done && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} />}
                  </div>
                  <div>
                    {item.date && <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', marginBottom: 2 }}>{item.date}</p>}
                    <p style={{ fontSize: 12, fontWeight: item.done ? 700 : 500, color: item.done ? '#001a38' : '#747781' }}>{item.titre}</p>
                    <p style={{ fontSize: 10, color: '#747781', marginTop: 1 }}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Protocoles */}
          <div className="rounded-xl p-5" style={{ background: '#ffdad6', border: '1px solid #fca5a5' }}>
            <div className="flex items-center gap-2 mb-3">
              <Shield size={14} color="#ba1a1a" />
              <p style={{ fontSize: 11, fontWeight: 800, color: '#ba1a1a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Protocoles souverains</p>
            </div>
            {[
              'Double verrouillage physique requis',
              "Enregistrement vidéo obligatoire lors de l'ouverture",
              'Notification immédiate au Procureur pour tout mouvement',
            ].map(p => (
              <div key={p} className="flex gap-2 mb-2">
                <span style={{ color: '#ba1a1a', flexShrink: 0 }}>•</span>
                <p style={{ fontSize: 11, color: '#93000a' }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
