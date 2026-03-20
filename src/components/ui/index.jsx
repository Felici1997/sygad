import { cn } from '@/lib/utils'

export function Badge({ children, variant = 'grey', className }) {
  const variants = {
    danger: { background: '#ffdad6', color: '#93000a' },
    warn:   { background: '#ffdbcd', color: '#743417' },
    ok:     { background: '#c3efda', color: '#1e6b3c' },
    info:   { background: '#d5e3ff', color: '#1f477b' },
    grey:   { background: '#e1e3e4', color: '#43474f' },
    navy:   { background: '#001a38', color: '#fff' },
  }
  return (
    <span className={cn('badge', className)} style={variants[variant] || variants.grey}>
      {children}
    </span>
  )
}

export function Card({ children, className, style }) {
  return (
    <div className={cn('card', className)} style={style}>
      {children}
    </div>
  )
}

export function SectionTitle({ children, subtitle, action }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        {subtitle && <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>{subtitle}</p>}
        <h1 className="font-display font-black text-2xl tracking-tight" style={{ color: '#001a38' }}>{children}</h1>
      </div>
      {action}
    </div>
  )
}

export function StatCard({ label, value, badge, badgeVariant, icon: Icon, accentColor, borderLeft }) {
  return (
    <div className="card p-5 flex gap-4 items-center" style={borderLeft ? { borderLeft: `3px solid ${borderLeft}` } : {}}>
      {Icon && (
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: accentColor + '22' }}>
          <Icon size={22} color={accentColor} />
        </div>
      )}
      <div>
        <p style={{ fontSize: 10, fontWeight: 700, color: '#747781', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</p>
        <p className="font-display font-black text-2xl" style={{ color: '#001a38' }}>{value}</p>
        {badge && <Badge variant={badgeVariant} className="mt-1">{badge}</Badge>}
      </div>
    </div>
  )
}

export function BarRow({ label, value, pct, color }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span style={{ color: '#747781' }}>{label}</span>
        <span className="font-bold" style={{ color: '#001a38' }}>{value}</span>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${pct}%`, background: color || '#001a38' }} />
      </div>
    </div>
  )
}

export function TimelineItem({ event, isLast }) {
  return (
    <div className={`tl-item relative flex gap-3 items-start pb-4 ${isLast ? '' : ''}`}>
      <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 relative z-10"
        style={{ background: `${event.color}22` }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: event.color }} />
      </div>
      <div>
        <p className="text-xs font-medium leading-snug" style={{ color: '#001a38' }}>{event.text}</p>
        <p style={{ fontSize: 10, color: '#747781', marginTop: 2 }}>{event.time}</p>
      </div>
    </div>
  )
}

export function LiveDot() {
  return (
    <div className="animate-live" style={{ width: 7, height: 7, borderRadius: '50%', background: '#1e6b3c', display: 'inline-block' }} />
  )
}

export function CountdownBadge({ level, text }) {
  const colors = {
    over:     { color: '#ba1a1a', fontWeight: 700 },
    critical: { color: '#ba1a1a', fontWeight: 700 },
    warning:  { color: '#d4815d', fontWeight: 600 },
    normal:   { color: '#747781', fontWeight: 500 },
  }
  return (
    <span className={level === 'critical' ? 'animate-tick' : ''} style={colors[level] || colors.normal}>
      {text}
      {level === 'over' && <Badge variant="danger" className="ml-1">DÉPASSÉ</Badge>}
    </span>
  )
}

export function AlertBadge({ alerte }) {
  const map = {
    CRITIQUE:  { v: 'danger', label: 'CRITIQUE' },
    IMMINENT:  { v: 'warn',   label: 'IMMINENT' },
    TRANSFERT: { v: 'info',   label: 'TRANSFERT' },
    LIBÉRÉ:    { v: 'ok',     label: 'LIBÉRÉ' },
    NORMAL:    { v: 'grey',   label: 'NORMAL' },
  }
  const { v, label } = map[alerte] || map.NORMAL
  return <Badge variant={v}>{label}</Badge>
}

export function StatutBadge({ statut }) {
  const map = {
    'Garde à vue':     { v: 'info',  label: 'Garde à vue' },
    'Mandat de dépôt': { v: 'navy',  label: 'Mandat de dépôt' },
    'Libéré':          { v: 'ok',    label: 'Libéré' },
  }
  const { v, label } = map[statut] || { v: 'grey', label: statut }
  return <Badge variant={v}>{label}</Badge>
}

export function Modal({ children, onClose, title, subtitle }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,26,56,.55)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full overflow-y-auto animate-fade-up"
        style={{ maxWidth: 700, maxHeight: '90vh' }}>
        {children}
      </div>
    </div>
  )
}
