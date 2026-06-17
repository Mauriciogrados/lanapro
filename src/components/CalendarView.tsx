import { useState } from 'react';
import type { Activity } from '../types';
import { COLOR_MAP } from '../data/colors';
import { DayActivitiesModal } from './DayActivitiesModal';

interface CalendarViewProps {
  activities: Activity[];
  onEdit: (activity: Activity) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onAddActivity: () => void;
}

const MONTH_NAMES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const DAY_ABBREVS = ['Do','Lu','Ma','Mi','Ju','Vi','Sa'];

function getTodayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

const PlusIcon = () => (
  <svg style={{ width: 14, height: 14 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const ChevLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const ChevRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

export function CalendarView({ activities, onEdit, onDelete, onToggle, onAddActivity }: CalendarViewProps) {
  const today = new Date();
  const [viewYear, setViewYear]   = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const todayStr = getTodayStr();

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  // Calendar math
  const firstDay       = new Date(viewYear, viewMonth, 1);
  const startOffset    = firstDay.getDay(); // 0=Sun
  const daysInMonth    = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevMonthLast  = new Date(viewYear, viewMonth, 0).getDate();

  // Group & sort activities by date
  const byDate = activities.reduce<Record<string, Activity[]>>((acc, a) => {
    if (!acc[a.date]) acc[a.date] = [];
    acc[a.date].push(a);
    return acc;
  }, {});
  Object.values(byDate).forEach(list =>
    list.sort((a, b) => a.startTime.localeCompare(b.startTime))
  );

  // Build grid
  type CellType = 'prev' | 'current' | 'next';
  const cells: { type: CellType; day: number; dateStr: string }[] = [];

  for (let i = 0; i < startOffset; i++) {
    const d = prevMonthLast - startOffset + i + 1;
    const m = viewMonth === 0 ? 12 : viewMonth;
    const y = viewMonth === 0 ? viewYear - 1 : viewYear;
    cells.push({ type: 'prev', day: d, dateStr: `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}` });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      type: 'current', day: d,
      dateStr: `${viewYear}-${String(viewMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,
    });
  }
  const tail = (7 - (cells.length % 7)) % 7;
  for (let i = 1; i <= tail; i++) {
    const m = viewMonth === 11 ? 1 : viewMonth + 2;
    const y = viewMonth === 11 ? viewYear + 1 : viewYear;
    cells.push({ type: 'next', day: i, dateStr: `${y}-${String(m).padStart(2,'0')}-${String(i).padStart(2,'0')}` });
  }

  // Side panel: one dominant activity per day, current month only, ordered by date
  const panelItems: { dateStr: string; activity: Activity }[] = Object.entries(byDate)
    .filter(([ds]) => { const [y, m] = ds.split('-').map(Number); return y === viewYear && m === viewMonth + 1; })
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([ds, acts]) => ({ dateStr: ds, activity: acts[0] }));

  const selectedActivities = selectedDate ? (byDate[selectedDate] || []) : [];

  return (
    <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', minHeight: 0 }}>

      {/* ── MAIN CALENDAR ── */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <h2 style={{ margin: 0, fontSize: 30, fontWeight: 800, color: '#ffffff', letterSpacing: '-.02em', lineHeight: 1 }}>
            {MONTH_NAMES[viewMonth]}{' '}
            <span style={{ color: 'rgba(255,255,255,.38)', fontWeight: 700 }}>{viewYear}</span>
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={prevMonth} style={navBtn} onMouseEnter={e => hoverIn(e)} onMouseLeave={e => hoverOut(e)}>
              <ChevLeft />
            </button>
            <button onClick={nextMonth} style={navBtn} onMouseEnter={e => hoverIn(e)} onMouseLeave={e => hoverOut(e)}>
              <ChevRight />
            </button>
            <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,.1)', margin: '0 4px' }} />
            <button
              onClick={onAddActivity}
              style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '9px 16px', background: '#ffffff', border: 'none', borderRadius: 11, color: '#000', fontSize: 13, fontWeight: 700, cursor: 'pointer', outline: 'none', fontFamily: 'inherit', transition: 'background .15s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#e8e8e8'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
            >
              <PlusIcon /> Nueva
            </button>
          </div>
        </div>

        {/* Day-of-week headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 8, marginBottom: 8 }}>
          {DAY_ABBREVS.map(d => (
            <div key={d} style={{ fontSize: 11.5, fontWeight: 700, color: 'rgba(255,255,255,.3)', textAlign: 'center', letterSpacing: '.1em', textTransform: 'uppercase' }}>
              {d}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 8 }}>
          {cells.map((cell, i) => {
            const isCurrent  = cell.type === 'current';
            const isToday    = isCurrent && cell.dateStr === todayStr;
            const acts       = byDate[cell.dateStr] || [];
            const dominant   = acts[0];
            const secondary  = acts.slice(1);
            const cfg        = dominant ? COLOR_MAP[dominant.color] : null;
            const hasActivities = acts.length > 0;
            const clickable  = isCurrent && hasActivities;

            return (
              <div
                key={i}
                onClick={() => clickable && setSelectedDate(cell.dateStr)}
                style={{
                  borderRadius: 14,
                  minHeight: 90,
                  padding: '10px 10px 11px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: clickable ? 'pointer' : 'default',
                  background: cfg ? cfg.hex : (isCurrent ? '#111111' : '#0C0C0C'),
                  border: isToday && !cfg
                    ? '1.5px solid rgba(6,182,212,.55)'
                    : cfg
                    ? 'none'
                    : '1px solid rgba(255,255,255,.06)',
                  opacity: isCurrent ? 1 : 0.3,
                  transition: 'filter .15s, transform .15s',
                  boxShadow: cfg ? `0 4px 20px ${cfg.hex}33` : 'none',
                }}
                onMouseEnter={e => {
                  if (!clickable) return;
                  const el = e.currentTarget as HTMLElement;
                  el.style.filter = 'brightness(1.13)';
                  el.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  if (!clickable) return;
                  const el = e.currentTarget as HTMLElement;
                  el.style.filter = '';
                  el.style.transform = '';
                }}
              >
                {/* Top area: day number + dots */}
                <div>
                  <span style={{
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: cfg
                      ? 'rgba(255,255,255,.95)'
                      : isToday
                      ? '#06B6D4'
                      : isCurrent
                      ? 'rgba(255,255,255,.8)'
                      : 'rgba(255,255,255,.25)',
                    display: 'block',
                    marginBottom: secondary.length > 0 ? 5 : 0,
                  }}>
                    {cell.day}
                  </span>

                  {secondary.length > 0 && (
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {secondary.slice(0, 5).map((act, idx) => (
                        <div
                          key={idx}
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            background: COLOR_MAP[act.color].hex,
                            border: cfg ? '1.5px solid rgba(0,0,0,.3)' : '1px solid rgba(255,255,255,.15)',
                            flexShrink: 0,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom: activity name */}
                {dominant && (
                  <div style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: 'rgba(255,255,255,.95)',
                    lineHeight: 1.3,
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    wordBreak: 'break-word',
                  } as React.CSSProperties}>
                    {dominant.title}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── SIDE PANEL ── */}
      <div style={{ width: 220, flexShrink: 0, paddingTop: 2 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,.45)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 14 }}>
          Actividades del mes
        </div>

        <div style={{ background: '#0E0E0E', border: '1px solid rgba(255,255,255,.07)', borderRadius: 16, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 11 }}>
          {panelItems.length === 0 ? (
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,.25)', textAlign: 'center', padding: '18px 0' }}>
              Sin actividades este mes
            </div>
          ) : (
            panelItems.map(({ dateStr, activity }) => {
              const cfg = COLOR_MAP[activity.color];
              const [, m, d] = dateStr.split('-').map(Number);
              const MONTHS_SHORT = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
              return (
                <div
                  key={activity.id}
                  style={{ display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer', padding: '4px 0' }}
                  onClick={() => setSelectedDate(dateStr)}
                >
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: cfg.hex, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {activity.title}
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,.3)', marginTop: 1 }}>
                      {d} {MONTHS_SHORT[m - 1]}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── DAY MODAL ── */}
      {selectedDate && selectedActivities.length > 0 && (
        <DayActivitiesModal
          dateStr={selectedDate}
          activities={selectedActivities}
          onClose={() => setSelectedDate(null)}
          onEdit={activity => { setSelectedDate(null); onEdit(activity); }}
          onDelete={id => {
            onDelete(id);
            // If last activity for this day, close modal
            if (selectedActivities.length <= 1) setSelectedDate(null);
          }}
          onToggle={onToggle}
        />
      )}
    </div>
  );
}

const navBtn: React.CSSProperties = {
  width: 34, height: 34, borderRadius: 10,
  background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.09)',
  color: '#ffffff', cursor: 'pointer', outline: 'none',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'background .15s',
};

function hoverIn(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.12)';
}
function hoverOut(e: React.MouseEvent) {
  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.06)';
}
