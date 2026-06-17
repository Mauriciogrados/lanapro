import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MetricsGrid } from './components/MetricsGrid';
import { Agenda } from './components/Agenda';
import { CalendarView } from './components/CalendarView';
import { AddActivityModal } from './components/AddActivityModal';
import { useActivities } from './hooks/useActivities';
import type { Activity, NavPage } from './types';

function getTodayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getTomorrowStr(todayStr: string): string {
  const [y, m, d] = todayStr.split('-').map(Number);
  const t = new Date(y, m - 1, d + 1);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

export default function App() {
  const { activities, toggleComplete, addActivity, editActivity, deleteActivity } = useActivities();
  const [activePage, setActivePage] = useState<NavPage>('inicio');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);

  const todayStr = getTodayStr();
  const tomorrowStr = getTomorrowStr(todayStr);

  const todayPending = activities.filter(a => a.date === todayStr && !a.completed).length;

  function handleOpenAdd() {
    setEditingActivity(null);
    setModalOpen(true);
  }

  function handleEdit(activity: Activity) {
    setEditingActivity(activity);
    setModalOpen(true);
  }

  function handleSave(data: {
    title: string; description: string; date: string;
    startTime: string; endTime: string; color: import('./types').ActivityColorKey; reminder: string;
  }) {
    if (editingActivity) {
      editActivity(editingActivity.id, data);
    } else {
      addActivity(data);
    }
  }

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,255,255,.025) 0%, transparent 60%), linear-gradient(180deg, #050505 0%, #080808 55%, #0f0f0f 100%)',
    }}>
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main style={{
        flex: 1,
        overflowY: 'auto',
        padding: '36px 44px',
        display: 'flex',
        flexDirection: 'column',
        gap: 30,
        minWidth: 0,
        marginLeft: 240,
      }}>
        {activePage === 'inicio' && (
          <>
            <Header todayCount={todayPending} onAddActivity={handleOpenAdd} />
            <MetricsGrid activities={activities} todayStr={todayStr} streak={12} />
            <Agenda
              activities={activities}
              todayStr={todayStr}
              tomorrowStr={tomorrowStr}
              onToggle={toggleComplete}
              onEdit={handleEdit}
              onDelete={deleteActivity}
            />
          </>
        )}

        {activePage === 'calendario' && (
          <CalendarView
            activities={activities}
            onEdit={handleEdit}
            onDelete={deleteActivity}
            onToggle={toggleComplete}
            onAddActivity={handleOpenAdd}
          />
        )}

        {(activePage === 'racha' || activePage === 'configuracion') && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: 12, paddingTop: 80 }}>
            <div style={{ fontSize: 48, opacity: 0.15 }}>{activePage === 'racha' ? '🔥' : '⚙️'}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,.25)' }}>
              {activePage === 'racha' ? 'Racha' : 'Configuración'}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,.15)' }}>Próximamente</div>
          </div>
        )}
      </main>

      {modalOpen && (
        <AddActivityModal
          onClose={() => { setModalOpen(false); setEditingActivity(null); }}
          onSave={handleSave}
          editingActivity={editingActivity}
          todayStr={todayStr}
        />
      )}
    </div>
  );
}
