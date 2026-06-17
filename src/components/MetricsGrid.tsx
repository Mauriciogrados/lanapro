import type { Activity } from '../types';

interface MetricsGridProps {
  activities: Activity[];
  todayStr: string;
  streak: number;
}

interface MetricCardProps {
  icon: React.ReactNode;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  value: number | string;
  label: string;
}

function MetricCard({ icon, iconBg, iconBorder, iconColor, badgeText, badgeBg, badgeColor, value, label }: MetricCardProps) {
  return (
    <div
      style={{
        background: '#0A0A0A',
        border: '1px solid rgba(255,255,255,.09)',
        borderRadius: 22,
        padding: 22,
        display: 'flex', flexDirection: 'column', gap: 14,
        boxShadow: '0 4px 28px rgba(0,0,0,.4)',
        transition: 'transform .2s ease, box-shadow .2s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = 'translateY(-3px)';
        el.style.boxShadow = '0 16px 44px rgba(0,0,0,.35)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = '0 4px 28px rgba(0,0,0,.4)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 13,
          background: iconBg, border: `1px solid ${iconBorder}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ width: 18, height: 18, color: iconColor, display: 'block' }}>{icon}</span>
        </div>
        <div style={{ background: badgeBg, color: badgeColor, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 99, letterSpacing: '.04em' }}>
          {badgeText}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 44, fontWeight: 800, color: '#f8fafc', lineHeight: 1, letterSpacing: '-.03em' }}>{value}</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', marginTop: 5, fontWeight: 500 }}>{label}</div>
      </div>
    </div>
  );
}

const GridIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);
const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const FlameIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

export function MetricsGrid({ activities, todayStr, streak }: MetricsGridProps) {
  const todayActivities = activities.filter(a => a.date === todayStr);
  const total = todayActivities.length;
  const completed = todayActivities.filter(a => a.completed).length;
  const pending = total - completed;
  const completedPct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, minmax(140px, 215px))',
      gap: 14,
    }}>
      <MetricCard
        icon={<GridIcon />}
        iconBg="rgba(6,182,212,.13)" iconBorder="rgba(6,182,212,.2)" iconColor="#06B6D4"
        badgeText="hoy" badgeBg="rgba(6,182,212,.12)" badgeColor="#06B6D4"
        value={total} label="Tareas hoy"
      />
      <MetricCard
        icon={<CheckCircleIcon />}
        iconBg="rgba(16,185,129,.13)" iconBorder="rgba(16,185,129,.2)" iconColor="#10B981"
        badgeText={`${completedPct}%`} badgeBg="rgba(16,185,129,.12)" badgeColor="#10B981"
        value={completed} label="Completadas"
      />
      <MetricCard
        icon={<ClockIcon />}
        iconBg="rgba(245,158,11,.13)" iconBorder="rgba(245,158,11,.2)" iconColor="#F59E0B"
        badgeText="activas" badgeBg="rgba(245,158,11,.12)" badgeColor="#F59E0B"
        value={pending} label="Pendientes"
      />
      <MetricCard
        icon={<FlameIcon />}
        iconBg="rgba(236,72,153,.13)" iconBorder="rgba(236,72,153,.2)" iconColor="#EC4899"
        badgeText="días" badgeBg="rgba(236,72,153,.12)" badgeColor="#EC4899"
        value={streak} label="Racha activa"
      />
    </div>
  );
}
