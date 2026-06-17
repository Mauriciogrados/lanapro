import type { NavPage } from '../types';

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
}

const NAV_ITEMS: { id: NavPage; label: string; icon: React.ReactNode }[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'calendario',
    label: 'Calendario',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 'racha',
    label: 'Racha',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
  },
];

const SettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const DotsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="5" r="1" fill="currentColor" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="19" r="1" fill="currentColor" />
  </svg>
);

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside style={{
      width: 240,
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      display: 'flex',
      flexDirection: 'column',
      background: '#060606',
      borderRight: '1px solid rgba(255,255,255,.07)',
      zIndex: 20,
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 22px 24px', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <img
            src="/logo-blanco.webp"
            alt="L.A.N.A."
            style={{ width: 64, height: 64, objectFit: 'contain', flexShrink: 0 }}
          />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '.14em', color: '#ffffff', lineHeight: 1 }}>
              L.A.N.A.
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '14px 10px', flex: 1, display: 'flex', flexDirection: 'column', gap: 3, overflowY: 'auto' }}>
        {NAV_ITEMS.map(item => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                padding: '10px 12px',
                borderRadius: 12,
                border: isActive ? '1px solid rgba(6,182,212,.28)' : '1px solid transparent',
                background: isActive ? 'rgba(6,182,212,.1)' : 'transparent',
                cursor: 'pointer',
                transition: 'background .15s, border-color .15s',
                outline: 'none',
                width: '100%',
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.055)'; }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <span style={{ width: 17, height: 17, flexShrink: 0, color: isActive ? '#06B6D4' : '#475569', display: 'block' }}>
                {item.icon}
              </span>
              <span style={{ fontSize: 13.5, fontWeight: isActive ? 600 : 500, color: isActive ? '#e2e8f0' : '#64748b', flex: 1, textAlign: 'left' }}>
                {item.label}
              </span>
              {item.id === 'inicio' && (
                <div style={{ background: 'rgba(6,182,212,.2)', color: '#06B6D4', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99, letterSpacing: '.02em' }}>
                  6
                </div>
              )}
            </button>
          );
        })}

        <div style={{ height: 1, background: 'rgba(255,255,255,.05)', margin: '6px 2px' }} />

        <button
          onClick={() => onNavigate('configuracion')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 11,
            padding: '10px 12px',
            borderRadius: 12,
            border: activePage === 'configuracion' ? '1px solid rgba(6,182,212,.28)' : '1px solid transparent',
            background: activePage === 'configuracion' ? 'rgba(6,182,212,.1)' : 'transparent',
            cursor: 'pointer',
            transition: 'background .15s, border-color .15s',
            outline: 'none',
            width: '100%',
          }}
          onMouseEnter={e => { if (activePage !== 'configuracion') (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.055)'; }}
          onMouseLeave={e => { if (activePage !== 'configuracion') (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          <span style={{ width: 17, height: 17, flexShrink: 0, color: activePage === 'configuracion' ? '#06B6D4' : '#475569', display: 'block' }}>
            <SettingsIcon />
          </span>
          <span style={{ fontSize: 13.5, fontWeight: 500, color: activePage === 'configuracion' ? '#e2e8f0' : '#64748b', flex: 1, textAlign: 'left' }}>
            Configuración
          </span>
        </button>
      </nav>

      {/* User profile */}
      <div style={{ padding: '12px 10px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,.04)' }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg,#06B6D4,#8B5CF6)',
            flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#fff',
          }}>A</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Alejandro</div>
            <div style={{ fontSize: 11, color: '#334155', fontWeight: 500 }}>Plan Premium</div>
          </div>
          <span style={{ width: 15, height: 15, color: '#334155', flexShrink: 0, cursor: 'pointer', display: 'block' }}>
            <DotsIcon />
          </span>
        </div>
      </div>
    </aside>
  );
}
