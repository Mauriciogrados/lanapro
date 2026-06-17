import { useEffect } from 'react';
import type { Activity } from '../types';
import { COLOR_MAP } from '../data/colors';

interface DayActivitiesModalProps {
  dateStr: string;
  activities: Activity[];
  onClose: () => void;
  onEdit: (activity: Activity) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

const MONTH_NAMES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DAY_NAMES   = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];

function formatModalDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const dayName = DAY_NAMES[dt.getDay()];
  return `${dayName.charAt(0).toUpperCase() + dayName.slice(1)}, ${d} de ${MONTH_NAMES[m - 1]} de ${y}`;
}

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const EditIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

export function DayActivitiesModal({ dateStr, activities, onClose, onEdit, onDelete, onToggle }: DayActivitiesModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'rgba(0,0,0,.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{ width: '100%', maxWidth: 480, background: '#0E0E0E', border: '1px solid #242424', borderRadius: 20, boxShadow: '0 32px 80px rgba(0,0,0,.9)', overflow: 'hidden', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <div style={{ padding: '24px 24px 18px', borderBottom: '1px solid #1A1A1A' }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#ffffff', letterSpacing: '-.01em' }}>
            {formatModalDate(dateStr)}
          </div>
          <div style={{ fontSize: 13, color: '#A7ACC2', marginTop: 4 }}>
            {activities.length} actividad{activities.length !== 1 ? 'es' : ''} programada{activities.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* List */}
        <div style={{ padding: '16px 24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {activities.map(activity => {
            const cfg = COLOR_MAP[activity.color];
            return (
              <div key={activity.id} style={{ background: '#141414', border: '1px solid #222222', borderRadius: 14, overflow: 'hidden', display: 'flex' }}>
                {/* Color stripe */}
                <div style={{ width: 4, background: cfg.hex, flexShrink: 0 }} />

                <div style={{ flex: 1, padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.hex, flexShrink: 0 }} />
                      <span style={{ fontSize: 14, fontWeight: 700, color: activity.completed ? '#475569' : '#f1f5f9', textDecoration: activity.completed ? 'line-through' : 'none', textDecorationColor: 'rgba(100,116,139,.5)' }}>
                        {activity.title}
                      </span>
                    </div>
                    {(activity.startTime || activity.endTime) && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: activity.description ? 6 : 0 }}>
                        <span style={{ color: '#A1A1AA', display: 'flex' }}><ClockIcon /></span>
                        <span style={{ fontSize: 12, color: '#A1A1AA' }}>
                          {activity.startTime}{activity.endTime ? ` – ${activity.endTime}` : ''}
                        </span>
                      </div>
                    )}
                    {activity.description && (
                      <div style={{ fontSize: 12, color: '#71717A', lineHeight: 1.5 }}>
                        {activity.description}
                      </div>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button
                      onClick={() => onToggle(activity.id)}
                      title={activity.completed ? 'Marcar pendiente' : 'Completar'}
                      style={{
                        width: 28, height: 28, borderRadius: 8, border: 'none', cursor: 'pointer', outline: 'none',
                        background: activity.completed ? 'rgba(16,185,129,.18)' : 'rgba(255,255,255,.06)',
                        color: activity.completed ? '#10B981' : '#A1A1AA',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .15s',
                      }}
                    ><CheckIcon /></button>
                    <button
                      onClick={() => onEdit(activity)}
                      title="Editar"
                      style={{ width: 28, height: 28, borderRadius: 8, border: 'none', cursor: 'pointer', outline: 'none', background: 'rgba(255,255,255,.06)', color: '#A1A1AA', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .15s' }}
                    ><EditIcon /></button>
                    <button
                      onClick={() => { onDelete(activity.id); }}
                      title="Eliminar"
                      style={{ width: 28, height: 28, borderRadius: 8, border: 'none', cursor: 'pointer', outline: 'none', background: 'rgba(239,68,68,.1)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .15s' }}
                    ><TrashIcon /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 24px 22px', borderTop: '1px solid #1A1A1A' }}>
          <button
            onClick={onClose}
            style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,.06)', border: '1px solid #2A2A2A', borderRadius: 12, color: '#ffffff', fontSize: 14, fontWeight: 600, cursor: 'pointer', outline: 'none', transition: 'background .15s', fontFamily: 'inherit' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.1)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.06)'; }}
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
