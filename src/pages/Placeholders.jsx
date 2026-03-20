import { Badge } from '../components/ui'

function ComingSoon({ module, title, description }) {
  return (
    <div className="max-w-screen-xl mx-auto px-8 py-16 text-center">
      <Badge variant="info" className="mb-4">{module}</Badge>
      <h1 className="font-display font-black text-3xl mb-3" style={{ color: '#001a38' }}>{title}</h1>
      <p style={{ fontSize: 14, color: '#747781', maxWidth: 480, margin: '0 auto', lineHeight: 1.6 }}>{description}</p>
      <div className="mt-8 p-6 rounded-xl inline-block" style={{ background: '#f8f9fa', border: '1px solid #e1e3e4' }}>
        <p style={{ fontSize: 12, color: '#747781' }}>
          🗄 Cette page sera connectée à <strong>Supabase</strong> lors de la prochaine phase.<br/>
          Les données sont actuellement simulées via les mock data locaux.
        </p>
      </div>
    </div>
  )
}

export function Arrestations() {
  return <ComingSoon module="Module 1" title="Enregistrement des Arrestations" description="Saisie complète des informations d'identité, motif, lieu, date/heure, agents impliqués, photo, objets saisis, état de santé." />
}

export function Documents() {
  return <ComingSoon module="Module 3" title="Gestion Documentaire" description="Génération automatique des PV, bordereaux de transfert, certificats de détention, fiches de libération — en format PDF certifié SYGAD." />
}

export function Statistiques() {
  return <ComingSoon module="Module 4" title="Statistiques & Rapports" description="Rapports périodiques automatisés pour le Ministère. Visualisations avancées des indicateurs clés de performance." />
}

export function Parametres() {
  return <ComingSoon module="Administration" title="Paramètres" description="Gestion des utilisateurs, des commissariats, des rôles et des droits d'accès à la plateforme SYGAD." />
}
