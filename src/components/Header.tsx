interface HeaderProps {
  todayCount: number;
  onAddActivity: () => void;
}

function formatDate(date: Date): string {
  const days = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const day = days[date.getDay()];
  const num = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day.charAt(0).toUpperCase() + day.slice(1)}, ${num} de ${month} de ${year}`;
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'Buenos días,';
  if (h >= 12 && h < 19) return 'Buenas tardes,';
  return 'Buenas noches,';
}

const PlusIcon = () => (
  <svg style={{ width: 15, height: 15 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export function Header({ todayCount, onAddActivity }: HeaderProps) {
  const today = new Date();
  const pendingToday = todayCount;

  return (
    <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
      <div>
        <div style={{
          fontSize: 12.5, fontWeight: 500, color: 'rgba(255,255,255,.65)',
          letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 8,
        }}>
          {formatDate(today)}
        </div>
        <h1 style={{ fontSize: 38, fontWeight: 800, color: '#ffffff', lineHeight: 1.08, margin: '0 0 10px', letterSpacing: '-.02em' }}>
          {getGreeting()} <span style={{ color: '#7EF7D0' }}>Alejandro</span>
        </h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,.6)', fontWeight: 400, margin: 0, lineHeight: 1.5 }}>
          Tienes <strong style={{ color: '#ffffff', fontWeight: 600 }}>{pendingToday} actividades</strong> pendientes para hoy.
        </p>
      </div>

      <button
        onClick={onAddActivity}
        style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 22px',
          background: '#ffffff', border: '1px solid rgba(255,255,255,.15)',
          borderRadius: 14, color: '#000000',
          fontSize: 13.5, fontWeight: 700,
          whiteSpace: 'nowrap', marginTop: 6,
          cursor: 'pointer', outline: 'none',
          transition: 'background .15s, border-color .15s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#e8e8e8'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
      >
        <PlusIcon />
        Añadir actividad
      </button>
    </header>
  );
}
