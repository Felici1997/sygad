import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import { Modal } from '../ui'
import { useToast } from '@/hooks/useToast'

export default function NewArrestModal({ onClose }) {
  const toast = useToast()
  const [form, setForm] = useState({
    nom: '', prenom: '', dob: '', lieuNaissance: '', profession: '',
    nationalite: 'Congolaise', situation: 'Célibataire', domicile: '',
    motif: 'Flagrant délit', commissariat: 'Commissariat Central BZV',
    sante: '', taille: '', poids: '',
  })

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = () => {
    if (!form.nom || !form.prenom) return toast('Veuillez renseigner le nom et prénom', 'error')
    toast('Arrestation enregistrée avec succès — dossier créé')
    onClose()
  }

  const inputClass = "w-full rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-navy/20"
  const inputStyle = { border: '1px solid #e1e3e4', background: '#f8f9fa', color: '#001a38' }
  const labelStyle = { fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }

  return (
    <Modal onClose={onClose}>
      <div className="p-6 flex items-center justify-between" style={{ borderBottom: '1px solid #e1e3e4' }}>
        <div>
          <h2 className="font-display font-black text-xl" style={{ color: '#001a38' }}>Nouvelle arrestation</h2>
          <p style={{ fontSize: 12, color: '#747781', marginTop: 2 }}>Enregistrement d'une garde à vue — Module 1</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface transition-colors"><X size={20} color="#747781" /></button>
      </div>

      <div className="p-6 space-y-6">
        {/* Identité */}
        <section>
          <p style={{ ...labelStyle, color: '#001a38', fontSize: 11, marginBottom: 12 }}>01. Identité civile</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>Nom de famille *</label>
              <input name="nom" value={form.nom} onChange={handle} placeholder="Ex: NDOUNGA" className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Prénoms *</label>
              <input name="prenom" value={form.prenom} onChange={handle} placeholder="Ex: Jean-Paul" className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Date de naissance</label>
              <input name="dob" type="date" value={form.dob} onChange={handle} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Lieu de naissance</label>
              <input name="lieuNaissance" value={form.lieuNaissance} onChange={handle} placeholder="Brazzaville" className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Nationalité</label>
              <input name="nationalite" value={form.nationalite} onChange={handle} className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Situation maritale</label>
              <select name="situation" value={form.situation} onChange={handle} className={inputClass} style={inputStyle}>
                <option>Célibataire</option><option>Marié</option><option>Divorcé</option><option>Veuf</option>
              </select>
            </div>
            <div className="col-span-2">
              <label style={labelStyle}>Domicile habituel</label>
              <input name="domicile" value={form.domicile} onChange={handle} placeholder="Adresse complète, quartier, arrondissement…" className={inputClass} style={inputStyle} />
            </div>
          </div>
        </section>

        {/* Arrestation */}
        <section>
          <p style={{ ...labelStyle, color: '#001a38', fontSize: 11, marginBottom: 12 }}>02. Détails de l'arrestation</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label style={labelStyle}>Motif *</label>
              <select name="motif" value={form.motif} onChange={handle} className={inputClass} style={inputStyle}>
                <option>Flagrant délit</option>
                <option>Enquête judiciaire</option>
                <option>Mandat d'arrêt</option>
                <option>Récidive</option>
                <option>Détention préventive</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Commissariat d'affectation *</label>
              <select name="commissariat" value={form.commissariat} onChange={handle} className={inputClass} style={inputStyle}>
                <option>Commissariat Central BZV</option>
                <option>Poste de Police Ouenzé</option>
                <option>Commissariat Bacongo</option>
                <option>Commissariat Moungali</option>
                <option>Brigade Poto-Poto</option>
              </select>
            </div>
          </div>
        </section>

        {/* Signalement */}
        <section>
          <p style={{ ...labelStyle, color: '#001a38', fontSize: 11, marginBottom: 12 }}>03. Signalement anthropométrique</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label style={labelStyle}>Taille</label>
              <input name="taille" value={form.taille} onChange={handle} placeholder="1.75 m" className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Poids</label>
              <input name="poids" value={form.poids} onChange={handle} placeholder="70 kg" className={inputClass} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Teint</label>
              <input name="teint" value={form.teint} onChange={handle} placeholder="Noir" className={inputClass} style={inputStyle} />
            </div>
          </div>
        </section>

        {/* Santé */}
        <section>
          <p style={{ ...labelStyle, color: '#001a38', fontSize: 11, marginBottom: 12 }}>04. État de santé initial</p>
          <textarea
            name="sante" value={form.sante} onChange={handle} rows={3}
            placeholder="Observations médicales initiales…"
            className={inputClass} style={{ ...inputStyle, resize: 'none' }}
          />
        </section>

        <div className="flex justify-end gap-3 pt-2" style={{ borderTop: '1px solid #e1e3e4' }}>
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-surface" style={{ border: '1px solid #e1e3e4', color: '#747781' }}>
            Annuler
          </button>
          <button onClick={submit} className="px-5 py-2 rounded-lg text-sm font-bold text-white flex items-center gap-2 hover:opacity-90 transition-opacity" style={{ background: '#001a38' }}>
            <Plus size={15} /> Enregistrer
          </button>
        </div>
      </div>
    </Modal>
  )
}
