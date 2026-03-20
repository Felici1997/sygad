import { useState } from 'react'
import { FileText, Users, Archive, BarChart2, CheckSquare, Send } from 'lucide-react'
import { Badge } from '../components/ui'
import { TRANSMISSIONS } from '../data/mockData'
import { useToast } from '../hooks/useToast'

const ICON_MAP = { FileText, Users, Archive, BarChart2 }

export default function Parquet() {
  const toast = useToast()
  const t = TRANSMISSIONS[0]
  const [selectedProc, setSelectedProc] = useState('AM')
  const [conformiteChecked, setConformiteChecked] = useState(false)

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-8 space-y-8">
      <div className="animate-fade-up">
        <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
          DOSSIER DE TRANSMISSION NO. {t.id}
        </p>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display font-black text-3xl tracking-tight" style={{ color: '#001a38' }}>Clôture &amp; Transmission</h1>
            <p style={{ fontSize: 13, color: '#747781', marginTop: 6 }}>
              Préparation finale de l'envoi des pièces de procédure et scellés numériques au Parquet de la République.
            </p>
          </div>
          <div className="text-right">
            <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Statut actuel</p>
            <div className="flex items-center gap-2">
              <div style={{ width: 4, height: 36, background: '#001a38', borderRadius: 2 }} />
              <p className="font-display font-black text-xl" style={{ color: '#001a38' }}>{t.statut}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="animate-fade-up-2 grid grid-cols-12 gap-6">
        {/* Main content */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Récapitulatif */}
          <div className="card p-6">
            <h2 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
              Récapitulatif des pièces du dossier
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {t.pieces.map(p => {
                const Icon = ICON_MAP[p.icon] || FileText
                return (
                  <div key={p.nom} className="flex items-start gap-3 p-4 rounded-xl" style={{ border: '1px solid #e1e3e4' }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#f0f2f5' }}>
                      <Icon size={18} color="#001a38" />
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 700, color: '#001a38' }}>{p.nom}</p>
                      <p style={{ fontSize: 11, color: '#747781', marginTop: 2 }}>{p.detail}</p>
                      <button onClick={() => toast('Consultation du document…')}
                        style={{ fontSize: 10, fontWeight: 700, color: '#1f477b', letterSpacing: '0.05em', textTransform: 'uppercase', marginTop: 6 }}
                        className="hover:underline">
                        Consulter l'original
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Note de synthèse */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Note de synthèse (extrait)
              </h2>
              <Badge variant="grey">CONFIDENTIEL</Badge>
            </div>
            <div className="prose text-sm" style={{ color: '#001a38', lineHeight: 1.7 }}>
              {t.synthese.split('\n\n').map((para, i) => (
                <p key={i} style={{ marginBottom: 16 }}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-5">
          {/* Sélection procureur */}
          <div className="card p-5">
            <h3 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
              Sélection du procureur destinataire
            </h3>
            <div className="space-y-2">
              {[
                { initials: 'AM', nom: 'Me. Alain MBOUSSA', role: 'Procureur de la République', id: 'AM' },
                { initials: 'SD', nom: 'Me. Sarah DZINGA', role: 'Substitut du Procureur', id: 'SD' },
              ].map(p => (
                <button key={p.id} onClick={() => setSelectedProc(p.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors"
                  style={{
                    border: selectedProc === p.id ? '2px solid #001a38' : '1.5px solid #e1e3e4',
                    background: selectedProc === p.id ? '#f8f9fa' : 'white',
                  }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                    style={{ background: '#001a38', color: 'white' }}>{p.initials}</div>
                  <div className="flex-1">
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#001a38' }}>{p.nom}</p>
                    <p style={{ fontSize: 11, color: '#747781' }}>{p.role}</p>
                  </div>
                  {selectedProc === p.id && <CheckSquare size={18} color="#001a38" fill="#001a38" />}
                </button>
              ))}
            </div>
          </div>

          {/* Certificat de conformité */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <span>🛡</span>
              <h3 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Certificat de conformité</h3>
            </div>
            <p style={{ fontSize: 12, color: '#747781', lineHeight: 1.6, marginBottom: 16 }}>
              En signant ce dossier, vous certifiez que toutes les pièces ont été recueillies dans le respect du Code de Procédure Pénale et que l'intégrité numérique des preuves est maintenue par le protocole "Sovereign Ledger".
            </p>
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={conformiteChecked} onChange={e => setConformiteChecked(e.target.checked)}
                className="mt-0.5 rounded" style={{ accentColor: '#001a38' }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#001a38', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Je confirme la conformité légale
              </span>
            </label>
          </div>

          {/* Signature */}
          <div className="card p-5">
            <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
              Signature officier de police judiciaire
            </p>
            <div className="w-full h-20 rounded-lg flex items-center justify-center" style={{ background: '#f8f9fa', border: '1px dashed #e1e3e4' }}>
              <p style={{ fontSize: 36, color: '#001a38', fontFamily: 'serif', fontStyle: 'italic' }}>Jimm</p>
            </div>
            <p style={{ fontSize: 10, color: '#747781', marginTop: 8, fontFamily: 'DM Mono, monospace' }}>
              Horodatage sécurisé : {t.horodatage}
            </p>
          </div>

          {/* CTA Transfer */}
          <button
            onClick={() => {
              if (!conformiteChecked) { toast('Veuillez confirmer la conformité légale avant de transférer', 'error'); return }
              toast('Dossier transmis officiellement au Parquet')
            }}
            className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest text-white flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
            style={{ background: '#001a38', letterSpacing: '0.1em' }}>
            <Send size={18} />
            Transférer officiellement au Parquet
          </button>
        </div>
      </div>
    </div>
  )
}
