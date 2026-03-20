import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, History, Edit, Shield, Archive, FileText, Truck, CheckCircle, Download, Printer } from 'lucide-react'
import { Badge, StatutBadge, AlertBadge, CountdownBadge, Modal } from '../components/ui'
import { DETAINEES } from '../data/mockData'
import { calcCountdown, formatDate, formatDateTime } from '../lib/utils'
import { useToast } from '../hooks/useToast'

const DOCS = [
  { id: 'pv-mise', icon: FileText, titre: 'PV de Mise en Détention', detail: "Rapport d'incorporation initial" },
  { id: 'bordereau', icon: Truck, titre: 'Bordereau de Transfert', detail: 'Ordre de mission inter-centrale' },
  { id: 'cert', icon: CheckCircle, titre: 'Certificat de Détention', detail: 'Attestation de présence écrou' },
  { id: 'liberation', icon: Archive, titre: 'Fiche de Libération', detail: "Ordre d'élargissement définitif" },
]

export default function FicheDetenu() {
  const { id } = useParams()
  const toast = useToast()
  const [activeTab, setActiveTab] = useState('info')
  const d = DETAINEES.find(x => x.id === id)

  if (!d) return (
    <div className="max-w-screen-xl mx-auto px-8 py-16 text-center">
      <p style={{ fontSize: 14, color: '#747781' }}>Dossier introuvable — <Link to="/detention" className="underline" style={{ color: '#1f477b' }}>Retour à la liste</Link></p>
    </div>
  )

  const cd = calcCountdown(d.debutDetention, d.statut)

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-8 space-y-6">
      {/* Breadcrumb */}
      <div className="animate-fade-up flex items-center gap-3">
        <Link to="/detention" className="flex items-center gap-2 text-xs font-bold hover:underline" style={{ color: '#747781' }}>
          <ArrowLeft size={14} /> Gestion des Détentions
        </Link>
        <span style={{ color: '#e1e3e4' }}>›</span>
        <span style={{ fontSize: 12, color: '#001a38', fontWeight: 600 }}>Fiche individuelle</span>
      </div>

      {/* Page header */}
      <div className="animate-fade-up flex items-center justify-between">
        <div>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
            MODULE 3 : GESTION CARCÉRALE
          </p>
          <h1 className="font-display font-black text-2xl tracking-tight" style={{ color: '#001a38' }}>Fiche Individuelle du Détenu</h1>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => toast('Historique complet affiché')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-white"
            style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
            <History size={15} /> Historique
          </button>
          <button onClick={() => toast('Mode édition activé')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white hover:opacity-90 transition-opacity"
            style={{ background: '#001a38' }}>
            <Edit size={15} /> Modifier le dossier
          </button>
        </div>
      </div>

      {/* Alerte délai si critique */}
      {(cd.level === 'over' || cd.level === 'critical') && (
        <div className="animate-fade-up-2 flex items-center gap-4 p-4 rounded-xl"
          style={{ background: cd.level === 'over' ? '#ffdad6' : '#ffdbcd', borderLeft: `3px solid ${cd.level === 'over' ? '#ba1a1a' : '#d4815d'}` }}>
          <span style={{ fontSize: 22 }}>{cd.level === 'over' ? '⚠️' : '⏰'}</span>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: cd.level === 'over' ? '#ba1a1a' : '#d4815d' }}>
              {cd.level === 'over' ? `Délai légal dépassé de ${cd.text.replace('-', '')}` : `Délai expirant dans ${cd.text}`}
            </p>
            <p style={{ fontSize: 11, color: cd.level === 'over' ? '#93000a' : '#743417', opacity: 0.8, marginTop: 2 }}>
              {cd.level === 'over' ? 'Action requise immédiatement — Notifier le Parquet' : 'Préparation du dossier de déferrement recommandée'}
            </p>
          </div>
        </div>
      )}

      <div className="animate-fade-up-3 grid grid-cols-12 gap-6">
        {/* Left column */}
        <div className="col-span-12 lg:col-span-4 space-y-5">
          {/* Photo + identité */}
          <div className="card p-6">
            {d.surveillance === 'HAUTE' && (
              <div className="mb-3 flex justify-center">
                <span className="badge" style={{ background: '#ba1a1a', color: 'white', fontSize: 10, letterSpacing: '0.1em' }}>
                  HAUTE SURVEILLANCE
                </span>
              </div>
            )}
            <div className="w-full aspect-square rounded-xl mb-5 flex items-center justify-center"
              style={{ background: '#e1e3e4', maxHeight: 220 }}>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-2"
                  style={{ background: '#001a38' }}>
                  <span className="text-white font-display font-black text-3xl">
                    {d.nom.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <p style={{ fontSize: 11, color: '#747781' }}>Photo non disponible</p>
              </div>
            </div>
            <h2 className="font-display font-black text-xl text-center mb-1" style={{ color: '#001a38' }}>{d.nom}</h2>
            <p style={{ fontSize: 12, color: '#747781', textAlign: 'center', fontFamily: 'DM Mono, monospace' }}>N° Écrou : {d.id}</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: 'Date de naissance', value: d.dob ? new Date(d.dob).toLocaleDateString('fr-FR') : '—' },
                { label: 'Lieu de naissance', value: d.lieuNaissance || '—' },
                { label: 'Nationalité', value: d.nationalite || '—' },
                { label: 'Situation mat.', value: d.situation || '—' },
              ].map(item => (
                <div key={item.label}>
                  <p style={{ fontSize: 9, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{item.label}</p>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#001a38' }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Statut juridique */}
          <div className="rounded-xl p-5" style={{ background: '#001a38' }}>
            <div className="flex items-center justify-between mb-4">
              <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Statut juridique
              </p>
              <Shield size={16} color="rgba(255,255,255,.5)" />
            </div>
            <p className="font-display font-black text-xl text-white mb-4">{d.statut}</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span style={{ color: 'rgba(255,255,255,.5)' }}>Entrée :</span>
                <span style={{ color: 'white', fontFamily: 'DM Mono, monospace' }}>
                  {new Date(d.debutDetention).toLocaleDateString('fr-FR')}
                </span>
              </div>
              {d.mandat && (
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'rgba(255,255,255,.5)' }}>Mandat n° :</span>
                  <span style={{ color: 'white', fontFamily: 'DM Mono, monospace' }}>{d.mandat}</span>
                </div>
              )}
              {d.juridiction && (
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'rgba(255,255,255,.5)' }}>Juridiction :</span>
                  <span style={{ color: 'white' }}>{d.juridiction}</span>
                </div>
              )}
              <div className="flex justify-between text-xs">
                <span style={{ color: 'rgba(255,255,255,.5)' }}>Délai restant :</span>
                <CountdownBadge level={cd.level} text={cd.text} />
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 lg:col-span-8 space-y-5">
          {/* Tabs */}
          <div className="card overflow-hidden">
            <div className="flex" style={{ borderBottom: '1px solid #e1e3e4' }}>
              {[
                { id: 'info', label: 'Informations Générales' },
                { id: 'infractions', label: 'Infractions & Jugement' },
                { id: 'sante', label: 'Santé & Incidents' },
              ].map(t => (
                <button key={t.id} onClick={() => setActiveTab(t.id)}
                  className="px-5 py-3.5 text-sm font-bold transition-colors"
                  style={{
                    borderBottom: activeTab === t.id ? '2px solid #001a38' : '2px solid transparent',
                    color: activeTab === t.id ? '#001a38' : '#747781',
                    marginBottom: -1,
                  }}>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'info' && (
                <div className="grid grid-cols-2 gap-6">
                  {/* Signalement */}
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                      Signalement anthropométrique
                    </p>
                    <div className="space-y-3">
                      {[
                        { label: 'Taille', value: d.taille || '—' },
                        { label: 'Poids', value: d.poids || '—' },
                        { label: 'Teint', value: d.teint || '—' },
                        { label: 'Signes particuliers', value: d.signes || '—' },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between py-2" style={{ borderBottom: '1px solid #f0f2f5' }}>
                          <span style={{ fontSize: 12, color: '#747781' }}>{item.label}</span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: '#001a38' }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Contact urgence */}
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                      Contact d'urgence
                    </p>
                    <div className="space-y-3">
                      {[
                        { label: 'Nom du contact', value: d.contactNom || '—' },
                        { label: 'Lien de parenté', value: d.contactLien || '—' },
                        { label: 'Téléphone', value: d.contactTel || '—' },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between py-2" style={{ borderBottom: '1px solid #f0f2f5' }}>
                          <span style={{ fontSize: 12, color: '#747781' }}>{item.label}</span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: '#001a38' }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 rounded-lg" style={{ background: '#f8f9fa' }}>
                      <p style={{ fontSize: 11, fontWeight: 700, color: '#001a38', marginBottom: 4 }}>Commissariat d'affectation</p>
                      <p style={{ fontSize: 12, color: '#747781' }}>{d.commissariat}</p>
                      <p style={{ fontSize: 11, fontWeight: 700, color: '#001a38', marginTop: 8, marginBottom: 4 }}>Agent responsable</p>
                      <p style={{ fontSize: 12, color: '#747781' }}>{d.agent}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'infractions' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl" style={{ background: '#f8f9fa', border: '1px solid #e1e3e4' }}>
                    <p style={{ fontSize: 11, fontWeight: 800, color: '#001a38', marginBottom: 8 }}>Motif principal</p>
                    <p style={{ fontSize: 13, color: '#001a38' }}>{d.motif}</p>
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: '#f8f9fa', border: '1px solid #e1e3e4' }}>
                    <p style={{ fontSize: 11, fontWeight: 800, color: '#001a38', marginBottom: 8 }}>Statut judiciaire</p>
                    <StatutBadge statut={d.statut} />
                    {d.juridiction && <p style={{ fontSize: 12, color: '#747781', marginTop: 8 }}>Juridiction : {d.juridiction}</p>}
                  </div>
                  <p style={{ fontSize: 12, color: '#747781', fontStyle: 'italic' }}>
                    Les détails complets de l'infraction seront disponibles après connexion à la base de données Supabase.
                  </p>
                </div>
              )}

              {activeTab === 'sante' && (
                <div className="space-y-4">
                  <p style={{ fontSize: 12, color: '#747781', fontStyle: 'italic' }}>
                    Les données de santé seront disponibles après connexion à la base de données Supabase.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Génération de documents */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-black text-lg" style={{ color: '#001a38' }}>Génération de Documents Officiels</h3>
                <p style={{ fontSize: 12, color: '#747781', marginTop: 2 }}>Veuillez sélectionner le document à éditer au format PDF certifié SYGAD.</p>
              </div>
              <FileText size={22} color="#747781" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {DOCS.map(doc => (
                <button key={doc.id} onClick={() => toast(`Génération : ${doc.titre}…`)}
                  className="flex items-center gap-4 p-4 rounded-xl text-left transition-colors hover:bg-surface"
                  style={{ border: '1px solid #e1e3e4' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#f0f2f5' }}>
                    <doc.icon size={18} color="#001a38" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: 12, fontWeight: 700, color: '#001a38' }}>{doc.titre}</p>
                    <p style={{ fontSize: 10, color: '#747781', marginTop: 1 }}>{doc.detail}</p>
                  </div>
                  <Download size={16} color="#747781" />
                </button>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 pt-4" style={{ borderTop: '1px solid #e1e3e4' }}>
              <button onClick={() => toast('Export ZIP du dossier complet…')}
                className="py-3 rounded-lg text-sm font-bold transition-colors hover:bg-surface"
                style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
                EXPORTER TOUT LE DOSSIER (.ZIP)
              </button>
              <button onClick={() => toast('Impression de la fiche complète…')}
                className="py-3 rounded-lg text-sm font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                style={{ background: '#001a38' }}>
                <Printer size={15} /> IMPRIMER LA FICHE COMPLÈTE
              </button>
            </div>
          </div>

          {/* Historique des événements */}
          <div className="card p-6">
            <h3 style={{ fontSize: 11, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>
              Historique des événements
            </h3>
            <div className="space-y-4">
              {/* Entrée */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 rounded-full mt-1" style={{ background: '#001a38' }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ fontSize: 11, color: '#747781', fontFamily: 'DM Mono, monospace' }}>
                      {new Date(d.debutDetention).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </span>
                    <Badge variant="navy">ENTRÉE</Badge>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#001a38' }}>Arrestation initiale enregistrée</p>
                  <p style={{ fontSize: 11, color: '#747781', marginTop: 2 }}>Agent : {d.agent} — {d.commissariat}</p>
                </div>
              </div>
              {/* Événements du dossier */}
              {d.evenements?.map((ev, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 rounded-full mt-1" style={{
                      background: ev.type === 'INCIDENT' ? '#ba1a1a' : ev.type === 'SANTE' ? '#1e6b3c' : '#1f477b'
                    }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontSize: 11, color: '#747781', fontFamily: 'DM Mono, monospace' }}>
                        {new Date(ev.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                        {', '}
                        {new Date(ev.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <Badge variant={ev.type === 'INCIDENT' ? 'danger' : ev.type === 'SANTE' ? 'ok' : 'info'}>{ev.type}</Badge>
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#001a38' }}>{ev.titre}</p>
                    <p style={{ fontSize: 11, color: '#747781', marginTop: 2 }}>{ev.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions rapides */}
          <div className="flex flex-wrap gap-3">
            <button onClick={() => toast('Transfert initié vers le Parquet')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-white hover:opacity-90 transition-opacity"
              style={{ background: '#001a38' }}>
              <Truck size={15} /> Initier transfert
            </button>
            <button onClick={() => toast(`PV généré pour ${d.nom}`)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-colors hover:bg-white"
              style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
              <FileText size={15} /> Générer PV
            </button>
            <button onClick={() => toast(`Libération enregistrée pour ${d.nom}`)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-colors"
              style={{ border: '1px solid #c3efda', color: '#1e6b3c', background: '#f0fdf4' }}>
              <CheckCircle size={15} /> Libérer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
