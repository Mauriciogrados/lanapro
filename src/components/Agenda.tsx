import type { Activity } from '../types';
import { ActivityCard } from './ActivityCard';

interface AgendaProps {
  activities: Activity[];
  todayStr: string;
  tomorrowStr: string;
  onToggle: (id: string) => void;
  onEdit: (activity: Activity) => void;
  onDelete: (id: string) => void;
}

const CalIcon = () => (
  <svg style={{ width: 13, height: 13, flexShrink: 0, color: '#334155' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTH_NAMES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function formatGroupLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const dayName = DAY_NAMES[date.getDay()];
  const monthName = MONTH_NAMES[m - 1];
  return `${dayName.charAt(0).toUpperCase() + dayName.slice(1)} ${d} de ${monthName}`;
}

interface DateGroupProps {
  dateStr: string;
  activities: Activity[];
  badge?: { text: string; bg: string; color: string };
  todayStr: string;
  tomorrowStr: string;
  onToggle: (id: string) => void;
  onEdit: (activity: Activity) => void;
  onDelete: (id: string) => void;
}

function DateGroup({ dateStr, activities, badge, onToggle, onEdit, onDelete }: DateGroupProps) {
  if (activities.length === 0) return null;

  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, paddingLeft: 2 }}>
        <CalIcon />
        <span style={{ fontSize: 13.5, fontWeight: 700, color: '#e8e8e8' }}>{formatGroupLabel(dateStr)}</span>
        <span style={{ fontSize: 12, color: '#334155' }}>·</span>
        <span style={{ fontSize: 12, color: '#334155' }}>{activities.length} actividad{activities.length !== 1 ? 'es' : ''}</span>
        {badge && (
          <div style={{ background: badge.bg, color: badge.color, fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 99, letterSpacing: '.05em' }}>
            {badge.text}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {activities.map(a => (
          <ActivityCard key={a.id} activity={a} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

export function Agenda({ activities, todayStr, tomorrowStr, onToggle, onEdit, onDelete }: AgendaProps) {
  const grouped = activities.reduce<Record<string, Activity[]>>((acc, a) => {
    if (!acc[a.date]) acc[a.date] = [];
    acc[a.date].push(a);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort();

  function getBadge(dateStr: string) {
    if (dateStr === todayStr) return { text: 'Hoy', bg: 'rgba(6,182,212,.13)', color: '#06B6D4' };
    if (dateStr === tomorrowStr) return { text: 'Mañana', bg: 'rgba(59,130,246,.13)', color: '#3B82F6' };
    return undefined;
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', margin: 0, letterSpacing: '-.01em' }}>Mi agenda</h2>
        <span
          style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,.4)', letterSpacing: '.02em', cursor: 'pointer', transition: 'color .15s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.7)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.4)'; }}
        >
          Gestionar todas
        </span>
      </div>

      {sortedDates.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,.3)', fontSize: 14 }}>
          No hay actividades programadas. ¡Añade una para empezar!
        </div>
      )}

      {sortedDates.map(dateStr => (
        <DateGroup
          key={dateStr}
          dateStr={dateStr}
          activities={grouped[dateStr]}
          badge={getBadge(dateStr)}
          todayStr={todayStr}
          tomorrowStr={tomorrowStr}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
