function offset(days, h, m) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  d.setHours(d.getHours() - h, d.getMinutes() - m, 0, 0)
  return d.toISOString()
}

export const DETAINEES = [
  {
    id: 'PN-2024-00892', nom: 'MAKOSSO Brice', dob: '1988-03-14',
    lieuNaissance: 'Pointe-Noire', nationalite: 'Congolaise', situation: 'Célibataire',
    taille: '1.82 m', poids: '78 kg', teint: 'Noir', signes: 'Cicatrice arcade gauche',
    contactNom: 'Mlle. MAKOSSO Clarisse', contactLien: 'Sœur', contactTel: '+242 06 678 12 34',
    commissariat: 'Commissariat Central BZV', motif: 'Flagrant délit',
    statut: 'Garde à vue', debutDetention: offset(0, 3, 15), alerte: 'CRITIQUE',
    agent: 'Adj. BITSINDOU', mandat: null, juridiction: null, surveillance: 'HAUTE',
    photo: null,
    evenements: [
      { date: offset(0, 0, 30), type: 'VISITE', titre: 'Visite familiale autorisée', detail: 'Visiteur: Mboussa Clarisse (Sœur). Durée: 30mn.' },
      { date: offset(0, 3, 0), type: 'SANTE', titre: 'Consultation Infirmerie', detail: 'Examen de routine par le Dr. NGOUALA. État stable.' },
    ],
  },
  {
    id: 'PN-2024-01044', nom: 'TCHICAYA Noël', dob: '1992-07-22',
    lieuNaissance: 'Brazzaville', nationalite: 'Congolaise', situation: 'Marié',
    taille: '1.75 m', poids: '72 kg', teint: 'Noir', signes: 'Tatouage avant-bras droit',
    contactNom: 'M. TCHICAYA René', contactLien: 'Père', contactTel: '+242 05 512 34 56',
    commissariat: 'Poste de Police Ouenzé', motif: 'Récidive',
    statut: 'Garde à vue', debutDetention: offset(1, 19, 44), alerte: 'IMMINENT',
    agent: 'Sgt. MOUKASSA', mandat: null, juridiction: null, surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01123', nom: 'OKEMBA Serge', dob: '1979-11-05',
    lieuNaissance: 'Dolisie', nationalite: 'Congolaise', situation: 'Divorcé',
    taille: '1.80 m', poids: '85 kg', teint: 'Noir', signes: 'Aucun signe particulier',
    contactNom: 'Mme. OKEMBA Rose', contactLien: 'Mère', contactTel: '+242 06 234 56 78',
    commissariat: 'Commissariat Bacongo', motif: 'Enquête judiciaire',
    statut: 'Mandat de dépôt', debutDetention: offset(45, 0, 0), alerte: 'TRANSFERT',
    agent: 'Cdt. MAKOSSO', mandat: 'J-112/CAB/24', juridiction: 'TGI Brazzaville', surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-00951', nom: 'MOUAMBA Marie', dob: '1995-02-18',
    lieuNaissance: 'Brazzaville', nationalite: 'Congolaise', situation: 'Célibataire',
    taille: '1.65 m', poids: '58 kg', teint: 'Noir', signes: 'Aucun',
    contactNom: 'Mme. MOUAMBA Adèle', contactLien: 'Mère', contactTel: '+242 05 987 65 43',
    commissariat: 'Commissariat Moungali', motif: 'Détention préventive',
    statut: 'Garde à vue', debutDetention: offset(0, 6, 30), alerte: 'NORMAL',
    agent: 'Adj. NGANGA', mandat: null, juridiction: null, surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01201', nom: 'NZAOU Pierre', dob: '1985-08-30',
    lieuNaissance: 'Pointe-Noire', nationalite: 'Congolaise', situation: 'Marié',
    taille: '1.78 m', poids: '80 kg', teint: 'Noir', signes: 'Cicatrice front',
    contactNom: 'Mme. NZAOU Joëlle', contactLien: 'Épouse', contactTel: '+242 06 111 22 33',
    commissariat: 'Brigade Poto-Poto', motif: 'Flagrant délit',
    statut: 'Garde à vue', debutDetention: offset(0, 14, 5), alerte: 'NORMAL',
    agent: 'Sgt. BOUITI', mandat: null, juridiction: null, surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01342', nom: 'LOEMBA Clarisse', dob: '1990-05-12',
    lieuNaissance: 'Brazzaville', nationalite: 'Congolaise', situation: 'Célibataire',
    taille: '1.62 m', poids: '55 kg', teint: 'Noir', signes: 'Aucun',
    contactNom: 'M. LOEMBA André', contactLien: 'Père', contactTel: '+242 05 444 55 66',
    commissariat: 'Commissariat Central BZV', motif: 'Enquête',
    statut: 'Mandat de dépôt', debutDetention: offset(10, 0, 0), alerte: 'TRANSFERT',
    agent: 'Cdt. MAKOSSO', mandat: 'J-089/CAB/24', juridiction: 'TGI Brazzaville', surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01087', nom: 'ITOUA Jean-Marc', dob: '1983-12-01',
    lieuNaissance: 'Owando', nationalite: 'Congolaise', situation: 'Marié',
    taille: '1.70 m', poids: '75 kg', teint: 'Noir', signes: 'Tatouage nuque',
    contactNom: 'Mme. ITOUA Fatou', contactLien: 'Épouse', contactTel: '+242 06 777 88 99',
    commissariat: 'Poste de Police Ouenzé', motif: 'Récidive',
    statut: 'Garde à vue', debutDetention: offset(2, 46, 10), alerte: 'CRITIQUE',
    agent: 'Adj. BITSINDOU', mandat: null, juridiction: null, surveillance: 'HAUTE',
    photo: null,
    evenements: [
      { date: offset(1, 0, 0), type: 'INCIDENT', titre: "Refus d'obtempérer lors de l'appel", detail: 'Rapport disciplinaire n°44 transmis au régisseur.' },
    ],
  },
  {
    id: 'PN-2024-00834', nom: 'MABIALA Solange', dob: '1998-04-25',
    lieuNaissance: 'Brazzaville', nationalite: 'Congolaise', situation: 'Célibataire',
    taille: '1.68 m', poids: '60 kg', teint: 'Noir', signes: 'Aucun',
    contactNom: 'M. MABIALA Victor', contactLien: 'Père', contactTel: '+242 05 333 44 55',
    commissariat: 'Commissariat Bacongo', motif: 'Flagrant délit',
    statut: 'Garde à vue', debutDetention: offset(3, 50, 0), alerte: 'CRITIQUE',
    agent: 'Sgt. MOUKASSA', mandat: null, juridiction: null, surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01455', nom: 'NGANGA David', dob: '2001-09-15',
    lieuNaissance: 'Brazzaville', nationalite: 'Congolaise', situation: 'Célibataire',
    taille: '1.72 m', poids: '68 kg', teint: 'Noir', signes: 'Aucun',
    contactNom: 'Mme. NGANGA Philomène', contactLien: 'Mère', contactTel: '+242 06 555 66 77',
    commissariat: 'Commissariat Moungali', motif: 'Garde à vue simple',
    statut: 'Garde à vue', debutDetention: offset(1, 2, 0), alerte: 'NORMAL',
    agent: 'Adj. NGANGA', mandat: null, juridiction: null, surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01501', nom: 'BOUITI Alphonse', dob: '1975-01-08',
    lieuNaissance: 'Dolisie', nationalite: 'Congolaise', situation: 'Marié',
    taille: '1.76 m', poids: '82 kg', teint: 'Noir', signes: 'Lunettes',
    contactNom: 'Mme. BOUITI Rosalie', contactLien: 'Épouse', contactTel: '+242 05 222 33 44',
    commissariat: 'Brigade Poto-Poto', motif: 'Détention préventive',
    statut: 'Mandat de dépôt', debutDetention: offset(120, 0, 0), alerte: 'NORMAL',
    agent: 'Cdt. MAKOSSO', mandat: 'J-056/CAB/24', juridiction: 'TGI Brazzaville', surveillance: 'NORMALE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01558', nom: 'BISSANGOU Raïssa', dob: '1993-06-20',
    lieuNaissance: 'Brazzaville', nationalite: 'Congolaise', situation: 'Célibataire',
    taille: '1.60 m', poids: '52 kg', teint: 'Noir', signes: 'Aucun',
    contactNom: 'M. BISSANGOU Paul', contactLien: 'Frère', contactTel: '+242 06 999 88 77',
    commissariat: 'Commissariat Central BZV', motif: 'Enquête judiciaire',
    statut: 'Libéré', debutDetention: offset(1, 0, 0), alerte: 'LIBÉRÉ',
    agent: 'Sgt. BOUITI', mandat: null, juridiction: null, surveillance: 'AUCUNE',
    photo: null, evenements: [],
  },
  {
    id: 'PN-2024-01600', nom: 'MOUSSOKI Théodore', dob: '1980-11-11',
    lieuNaissance: 'Pointe-Noire', nationalite: 'Congolaise', situation: 'Marié',
    taille: '1.74 m', poids: '79 kg', teint: 'Noir', signes: 'Aucun',
    commissariat: 'Commissariat Bacongo', motif: 'Flagrant délit',
    statut: 'Libéré', debutDetention: offset(0, 22, 0), alerte: 'LIBÉRÉ',
    agent: 'Adj. BITSINDOU', mandat: null, juridiction: null, surveillance: 'AUCUNE',
    photo: null, evenements: [],
  },
]

export const DASHBOARD_STATS = {
  totalDetenus: 4821,
  gardeAVue: 1204,
  detentionPreventive: 2817,
  condamnes: 800,
  alertesCritiques: 42,
  conformiteMandela: 94.8,
  delaiMoyenGAV: 34.2,
  tauxDeferrement: 68,
  arrestations24h: 87,
  liberations24h: 64,
  transfertsEnAttente: 12,
  depassementsDelai: 5,
  juridictions: [
    { nom: 'Brazzaville', count: 2989, pct: 62 },
    { nom: 'Pointe-Noire', count: 1350, pct: 28 },
    { nom: 'Autres zones', count: 482, pct: 10 },
  ],
}

export const TIMELINE_EVENTS = [
  { time: 'Il y a 3 min', icon: 'AlertTriangle', color: '#ba1a1a', text: 'Alerte dépassement — PN-2024-01087 (ITOUA Jean-Marc)' },
  { time: 'Il y a 11 min', icon: 'Send', color: '#1f477b', text: 'Transfert initié vers Parquet — PN-2024-01342' },
  { time: 'Il y a 34 min', icon: 'Unlock', color: '#1e6b3c', text: 'Libération enregistrée — PN-2024-01558 (BISSANGOU)' },
  { time: 'Il y a 1h', icon: 'UserPlus', color: '#c8a96e', text: 'Nouvelle arrestation enregistrée — PN-2024-01600' },
  { time: 'Il y a 2h 15min', icon: 'FileText', color: '#4c616c', text: 'PV de garde à vue généré — PN-2024-01044' },
  { time: 'Il y a 3h', icon: 'Bell', color: '#d4815d', text: 'Parquet notifié — PN-2024-01123 (OKEMBA Serge)' },
]

export const RAPPORTS = [
  { id: 1, titre: 'Synthèse Quotidienne H24', date: "Aujourd'hui — 06:00", icon: 'FileText', isNew: true },
  { id: 2, titre: 'Audit Délais de Procédure', date: '12/05/2024', icon: 'BarChart2' },
  { id: 3, titre: 'Projections Infrastructures', date: '10/05/2024', icon: 'TrendingUp' },
  { id: 4, titre: 'Rapport mensuel Ministère', date: 'Avril 2024', icon: 'BookOpen' },
]

export const SCELLES = [
  {
    id: 'SCL-2023-0041', ref: 'BZ-01', dossier: '2023-PN-BZV-0492',
    nom: 'Montre de luxe (Rolex Submariner)', statut: 'SOUS SCELLÉ',
    description: 'Objet saisi lors de la perquisition au domicile du suspect principal. Présente des traces…',
    lieu: 'Coffre-fort (Salle A)', ojp: 'Lt. OKOUMA', priorite: null,
  },
  {
    id: 'SCL-2023-0042', ref: 'BZ-02', dossier: '2023-PN-BZV-0492',
    nom: 'Substance poudreuse blanche (250g)', statut: 'EXPERTISÉ',
    description: 'Sachet plastique thermosoudé. Contenu présumé : stupéfiants. En attente des résultats…',
    lieu: 'Laboratoire Central', ojp: null, priorite: 'HAUTE',
  },
]

export const AUDITIONS = [
  {
    id: 'N-2023-BRAZ-4492-PF', dossier: '2023-BRAZ-4492-PF',
    qualification: 'TÉMOIN', statut: 'BROUILLON',
    officier: 'Capitaine M. OKOMBI', unite: 'Commissariat Central de Brazzaville',
    nomFamille: 'NDOUNGA', prenoms: 'Jean-Paul',
    dateNaissance: '15/03/1985', lieuNaissance: 'Brazzaville',
    profession: 'Commerçant', domicile: 'Quartier Bacongo, Rue 12, Brazzaville',
    recit: "L'auditionné déclare avoir été présent sur les lieux le soir du 14 août entre 20h et 22h. Il rapporte avoir observé des individus suspects near the exit of the market.",
    questions: [
      { q: 'Où vous trouviez-vous le soir du 14 Août entre 20h et 22h ?', r: "J'étais chez mon beau-frère au quartier Talangaï pour fêter son anniversaire. Nous étions environ une dizaine de personnes." },
      { q: 'Connaissez-vous les personnes mises en cause ?', r: '' },
    ],
  },
]

export const TRANSMISSIONS = [
  {
    id: '2024-RC-0412', statut: 'PRÊT POUR SIGNATURE',
    procureur: { initials: 'AM', nom: 'Me. Alain MBOUSSA', role: 'Procureur de la République' },
    pieces: [
      { nom: 'PV d\'arrestation', detail: 'Signé le 12/05/2024 • 4 pages', icon: 'FileText' },
      { nom: 'PV d\'auditions (3)', detail: 'Dernière mise à jour hier • 18 pages', icon: 'Users' },
      { nom: 'Inventaire des scellés', detail: '12 items répertoriés • Certifié', icon: 'Archive' },
      { nom: 'Synthèse de l\'enquête', detail: 'Résumé exécutif OPJ • 2 pages', icon: 'BarChart2' },
    ],
    synthese: "L'enquête ouverte suite aux événements du 10 mai 2024 a permis d'identifier une structure organisée impliquée dans le trafic transfrontalier. Les éléments de preuve saisis (scellés 01 à 12) corroborent les aveux obtenus lors des auditions de la partie adverse.\n\nLes investigations techniques confirment l'utilisation de canaux de communication cryptés. La procédure est jugée complète et prête pour l'appréciation du Ministère Public.",
    horodatage: '14/05/2024 15:42:01 UTC+1',
  },
]
