import { useState } from 'react'
import { FileText, CheckCircle, Save, XCircle, Plus, ExternalLink } from 'lucide-react'
import { Badge } from '../components/ui'
import { AUDITIONS } from '../data/mockData'
import { useToast } from '../hooks/useToast'

const QUALIFICATIONS = [
  { id: 'temoin', label: 'TÉMOIN', icon: '👁' },
  { id: 'victime', label: 'VICTIME', icon: '🛡' },
  { id: 'mis_en_cause', label: 'MIS EN CAUSE', icon: '⚖' },
]

export default function Auditions() {
  const toast = useToast()
  const a = AUDITIONS[0]
  const [qual, setQual] = useState('temoin')
  const [form, setForm] = useState({ nomFamille: a.nomFamille, prenoms: a.prenoms, dateNaissance: a.dateNaissance, lieuNaissance: a.lieuNaissance, profession: a.profession, domicile: a.domicile })
  const [recit, setRecit] = useState(a.recit)
  const [questions, setQuestions] = useState(a.questions)
  const [conformite, setConformite] = useState({ droitsNotifies: true, identiteVerifiee: true, lectureSignature: false })

  const inputClass = "w-full rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20"
  const inputStyle = { border: '1px solid #e1e3e4', background: '#f8f9fa', color: '#001a38' }
  const labelStyle = { fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }

  const addQuestion = () => setQuestions(q => [...q, { q: '', r: '' }])
  const updateQ = (i, field, val) => setQuestions(qs => qs.map((q, idx) => idx === i ? { ...q, [field]: val } : q))

  return (
    <div className="max-w-screen-xl mx-auto px-8 py-8">
      <div className="grid grid-cols-12 gap-6">
        {/* Main form */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Breadcrumb */}
          <div className="animate-fade-up">
            <p style={{ fontSize: 11, color: '#747781' }}>
              <span style={{ color: '#1f477b', cursor: 'pointer' }}>Enquêtes</span>
              {' › '}N° 2023-BRAZ-4492-PF
              {' › '}Nouvelle Audition
            </p>
            <h1 className="font-display font-black text-2xl tracking-tight mt-2" style={{ color: '#001a38' }}>Procès-Verbal d'Audition</h1>
            <p style={{ fontSize: 12, color: '#747781', marginTop: 4 }}>Rédaction en cours d'un acte officiel de procédure judiciaire.</p>
            <div className="flex gap-3 mt-4">
              <button onClick={() => toast('PV PDF généré')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-white"
                style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
                <FileText size={15} /> Générer PV (PDF)
              </button>
              <button onClick={() => toast('PV validé et signé')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white hover:opacity-90"
                style={{ background: '#001a38' }}>
                ✍ Valider et Signer
              </button>
            </div>
          </div>

          {/* 01. Qualification */}
          <div className="card p-6 animate-fade-up-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ background: '#001a38' }} />
              <h2 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                01. Qualification de l'Auditionné
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {QUALIFICATIONS.map(q => (
                <button key={q.id} onClick={() => setQual(q.id)}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl transition-colors"
                  style={{
                    border: qual === q.id ? '2px solid #001a38' : '1.5px solid #e1e3e4',
                    background: qual === q.id ? '#f8f9fa' : 'white',
                  }}>
                  <span style={{ fontSize: 28 }}>{q.icon}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#001a38', letterSpacing: '0.07em' }}>{q.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 02. Identité */}
          <div className="card p-6 animate-fade-up-3">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ background: '#001a38' }} />
              <h2 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>02. Identité civile</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>Nom de famille</label>
                <input value={form.nomFamille} onChange={e => setForm(f => ({ ...f, nomFamille: e.target.value }))} className={inputClass} style={inputStyle} placeholder="Ex: NDINGA" />
              </div>
              <div>
                <label style={labelStyle}>Prénoms</label>
                <input value={form.prenoms} onChange={e => setForm(f => ({ ...f, prenoms: e.target.value }))} className={inputClass} style={inputStyle} placeholder="Ex: Jean-Paul" />
              </div>
              <div>
                <label style={labelStyle}>Date et lieu de naissance</label>
                <input value={form.dateNaissance} onChange={e => setForm(f => ({ ...f, dateNaissance: e.target.value }))} className={inputClass} style={inputStyle} placeholder="JJ/MM/AAAA à Brazzaville" />
              </div>
              <div>
                <label style={labelStyle}>Profession</label>
                <input value={form.profession} onChange={e => setForm(f => ({ ...f, profession: e.target.value }))} className={inputClass} style={inputStyle} placeholder="Ex: Commerçant" />
              </div>
              <div className="col-span-2">
                <label style={labelStyle}>Domicile habituel</label>
                <input value={form.domicile} onChange={e => setForm(f => ({ ...f, domicile: e.target.value }))} className={inputClass} style={inputStyle} placeholder="Adresse complète, quartier, arrondissement…" />
              </div>
            </div>
          </div>

          {/* 03. Récit */}
          <div className="card p-6 animate-fade-up-4">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ background: '#001a38' }} />
                <h2 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>03. Récit de l'audition</h2>
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Déclarations spontanées</span>
            </div>
            <textarea
              value={recit} onChange={e => setRecit(e.target.value)} rows={6}
              placeholder="Saisir ici le récit chronologique et détaillé des faits tels que rapportés par l'auditionné…"
              className="w-full rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 resize-none"
              style={{ border: '1px solid #e1e3e4', background: '#f8f9fa', color: '#001a38' }}
            />
            <p style={{ fontSize: 10, color: '#747781', textAlign: 'right', marginTop: 4 }}>MODE SAISIE LIBRE</p>
          </div>

          {/* 04. Q&R */}
          <div className="card p-6 animate-fade-up">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ background: '#001a38' }} />
              <h2 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>04. Questions &amp; Réponses</h2>
            </div>
            <div className="space-y-5">
              {questions.map((q, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white text-xs" style={{ background: '#001a38' }}>
                    Q{i+1}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <label style={{ ...labelStyle, color: '#001a38' }}>Question de l'enquêteur</label>
                      <input value={q.q} onChange={e => updateQ(i, 'q', e.target.value)}
                        className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-navy/20"
                        style={{ border: '1px solid #e1e3e4', background: 'white', color: '#001a38', fontWeight: 500 }}
                        placeholder="Saisir la question…" />
                    </div>
                    <div>
                      <label style={{ ...labelStyle }}>Réponse de l'auditionné</label>
                      <textarea value={q.r} onChange={e => updateQ(i, 'r', e.target.value)} rows={3}
                        className="w-full rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-navy/20 resize-none"
                        style={{ border: '1px solid #e1e3e4', background: '#f8f9fa', color: '#001a38' }}
                        placeholder="Saisir la réponse…" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={addQuestion}
              className="w-full mt-4 py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors hover:bg-surface"
              style={{ border: '1.5px dashed #e1e3e4', color: '#747781' }}>
              <Plus size={16} /> Ajouter une question
            </button>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-5">
          {/* Référence dossier */}
          <div className="rounded-xl p-5 animate-fade-up" style={{ background: '#001a38' }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
              Référence dossier
            </p>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,.5)', marginBottom: 4 }}>Unité de traitement</p>
            <p className="font-display font-bold text-white text-lg leading-tight mb-4">Commissariat Central de Brazzaville</p>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,.5)', marginBottom: 2 }}>Officier rédacteur</p>
            <p className="font-bold text-white">Capitaine M. OKOMBI</p>
            <div className="flex items-center gap-2 mt-4">
              <Badge variant="grey" style={{ fontSize: 9 }}>STATUT : BROUILLON</Badge>
              <span className="badge" style={{ fontSize: 9, background: '#1e6b3c', color: 'white' }}>LIVE</span>
            </div>
          </div>

          {/* Rappel juridique */}
          <div className="card p-5 animate-fade-up-2">
            <div className="flex items-center gap-2 mb-4">
              <span>⚖️</span>
              <h3 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Rappel juridique</h3>
            </div>
            <blockquote className="pl-3 text-xs leading-relaxed italic" style={{ borderLeft: '3px solid #001a38', color: '#747781' }}>
              "L'auditionné doit être informé de ses droits conformément au Code de Procédure Pénale. Toute déclaration doit être recueillie sans pression physique ou morale."
            </blockquote>
            <div className="mt-4 space-y-2">
              {[
                { label: 'Notification des droits effectuée', done: conformite.droitsNotifies },
                { label: 'Identité vérifiée (CNI/Passeport)', done: conformite.identiteVerifiee },
                { label: 'Lecture du PV avant signature', done: conformite.lectureSignature },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-xs">
                  <button onClick={() => setConformite(c => ({ ...c, [Object.keys(c).find(k => c[k] === item.done && !c[k] === !item.done)]: !item.done }))}>
                    {item.done
                      ? <CheckCircle size={14} color="#1e6b3c" fill="#1e6b3c" />
                      : <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid #e1e3e4' }} />
                    }
                  </button>
                  <span style={{ color: item.done ? '#001a38' : '#747781' }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Documents liés */}
          <div className="card p-5 animate-fade-up-3">
            <h3 style={{ fontSize: 12, fontWeight: 800, color: '#001a38', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Documents liés</h3>
            <div className="space-y-2">
              {[
                { nom: 'Photo_scene_crime_01.jpg', type: 'PIÈCE JOINTE #4', icon: '🖼' },
                { nom: 'Rapport_intervention.pdf', type: 'PIÈCE JOINTE #1', icon: '📄' },
              ].map(doc => (
                <div key={doc.nom} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-surface transition-colors" style={{ border: '1px solid #f0f2f5' }}>
                  <span>{doc.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#001a38' }} className="truncate">{doc.nom}</p>
                    <p style={{ fontSize: 10, color: '#747781' }}>{doc.type}</p>
                  </div>
                  <ExternalLink size={14} color="#747781" />
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="card p-5 space-y-3 animate-fade-up-4">
            <button onClick={() => toast('Brouillon enregistré')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-colors hover:bg-surface"
              style={{ border: '1px solid #e1e3e4', color: '#001a38' }}>
              <Save size={15} /> Enregistrer le brouillon
            </button>
            <button onClick={() => toast('Procédure annulée', 'error')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-colors"
              style={{ border: '1px solid #ffdad6', color: '#ba1a1a', background: '#fff8f8' }}>
              <XCircle size={15} /> Annuler la procédure
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
