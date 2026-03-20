import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric'
  }).format(new Date(date))
}

export function formatDateTime(date) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  }).format(new Date(date))
}

export function formatTime(date) {
  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).format(new Date(date))
}

export function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

export function calcCountdown(startDate, statut) {
  const now = new Date()
  const elapsed = (now - new Date(startDate)) / 3600000
  const limit = statut === 'Mandat de dépôt' ? 720 : 48
  const remaining = limit - elapsed
  if (remaining < 0) {
    const abs = Math.abs(remaining)
    const h = Math.floor(abs)
    const m = Math.floor((abs - h) * 60)
    return { text: `-${h}h ${String(m).padStart(2,'0')}m`, level: 'over' }
  }
  const h = Math.floor(remaining)
  const m = Math.floor((remaining - h) * 60)
  if (remaining < 2) return { text: `${h}h ${String(m).padStart(2,'0')}m`, level: 'critical' }
  if (remaining < 8) return { text: `${h}h ${String(m).padStart(2,'0')}m`, level: 'warning' }
  return { text: `${h}h ${String(m).padStart(2,'0')}m`, level: 'normal' }
}
