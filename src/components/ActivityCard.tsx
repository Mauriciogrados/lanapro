import type { Activity } from '../types';
import { COLOR_MAP } from '../data/colors';

interface ActivityCardProps {
  activity: Activity;
  onToggle: (id: string) => void;
  onEdit: (activity: Activity) => void;
  onDelete: (id: string) => void;
}

const ClockSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const CalSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const EditSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const TrashSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);
const CheckSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

function formatDateShort(dateStr: string): string {
  const [, m, d] = dateStr.split('-');
  const months = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return `${parseInt(d)} ${months[parseInt(m) - 1]}`;
}

export function ActivityCard({ activity, onToggle, onEdit, onDelete }: ActivityCardProps) {
  const { id, title, description, date, startTime, endTime, color, completed } = activity;
  const cfg = COLOR_MAP[color];

  const stripStyle: React.CSSProperties = completed
    ? { width: 70, background: cfg.bg, borderRight: `1px solid ${cfg.bg}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: '10px 6px', gap: 3 }
    : { width: 70, background: cfg.gradient, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: '10px 6px', gap: 3 };

  return (
    <div
      style={{
        display: 'flex', alignItems: 'stretch',
        background: completed ? '#0C0C0C' : '#0E0E0E',
        border: '1px solid rgba(255,255,255,.09)',
        borderRadius: 16, overflow: 'hidden',
        opacity: completed ? 0.55 : 1,
        cursor: 'pointer',
        transition: 'background .15s, border-color .15s',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = 'rgba(255,255,255,.045)';
        el.style.borderColor = cfg.hoverBorder;
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = completed ? '#0C0C0C' : '#0E0E0E';
        el.style.borderColor = 'rgba(255,255,255,.09)';
      }}
    >
      {/* Time strip */}
      <div style={stripStyle}>
        <span style={{ width: 15, height: 15, color: completed ? `${cfg.hex}b3` : 'rgba(255,255,255,.75)', display: 'block' }}>
          <ClockSvg />
        </span>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: completed ? cfg.hex : '#fff', letterSpacing: '.02em' }}>
          {startTime || '—'}
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '10px 16px', display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <span style={{
          fontSize: 14.5, fontWeight: 600,
          color: completed ? '#475569' : '#f1f5f9',
          textDecoration: completed ? 'line-through' : 'none',
          textDecorationColor: completed ? 'rgba(100,116,139,.5)' : 'none',
        }}>
          {title}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 10, height: 10, color: '#A1A1AA', display: 'block' }}><CalSvg /></span>
            <span style={{ fontSize: 11.5, color: '#A1A1AA' }}>{formatDateShort(date)}</span>
          </div>
          {(startTime || endTime) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 10, height: 10, color: '#A1A1AA', display: 'block' }}><ClockSvg /></span>
              <span style={{ fontSize: 11.5, color: '#A1A1AA' }}>
                {startTime}{endTime ? ` – ${endTime}` : ''}
              </span>
            </div>
          )}
        </div>

        {description && (
          <span style={{ fontSize: 12, color: '#A1A1AA', marginTop: 1, lineHeight: 1.4 }}>
            {description}
          </span>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '10px 14px', flexShrink: 0 }}>
        <button
          onClick={e => { e.stopPropagation(); onToggle(id); }}
          style={{
            width: 22, height: 22, borderRadius: 7,
            border: completed ? `1.5px solid rgba(255,255,255,.3)` : '1.5px solid rgba(255,255,255,.14)',
            background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            outline: 'none', transition: 'border-color .15s',
          }}
          title={completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        >
          {completed && (
            <span style={{ width: 12, height: 12, color: 'rgba(255,255,255,.8)', display: 'block' }}>
              <CheckSvg />
            </span>
          )}
        </button>

        <button
          onClick={e => { e.stopPropagation(); onEdit(activity); }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: 14, height: 14, color: '#ffffff', opacity: 0.2, transition: 'opacity .15s', outline: 'none', display: 'flex' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0.2'; }}
          title="Editar"
        >
          <EditSvg />
        </button>

        <button
          onClick={e => { e.stopPropagation(); onDelete(id); }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: 14, height: 14, color: '#ffffff', opacity: 0.2, transition: 'opacity .15s', outline: 'none', display: 'flex' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '0.2'; }}
          title="Eliminar"
        >
          <TrashSvg />
        </button>
      </div>
    </div>
  );
}
