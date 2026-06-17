import { useState, useEffect } from 'react';
import type { Activity, ActivityColorKey } from '../types';
import { MODAL_COLORS } from '../data/colors';

interface AddActivityModalProps {
  onClose: () => void;
  onSave: (data: {
    title: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string;
    color: ActivityColorKey;
    reminder: string;
  }) => void;
  editingActivity?: Activity | null;
  todayStr: string;
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: '#1C1C1C',
  border: '1px solid #2A2A2A',
  borderRadius: 12,
  color: '#ffffff',
  fontSize: 14,
  padding: '11px 14px',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color .15s',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: '#ffffff',
};

export function AddActivityModal({ onClose, onSave, editingActivity, todayStr }: AddActivityModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(todayStr);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [reminder, setReminder] = useState('');
  const [color, setColor] = useState<ActivityColorKey>('blue');
  const [titleError, setTitleError] = useState(false);

  useEffect(() => {
    if (editingActivity) {
      setTitle(editingActivity.title);
      setDescription(editingActivity.description);
      setDate(editingActivity.date);
      setStartTime(editingActivity.startTime);
      setEndTime(editingActivity.endTime);
      setReminder(editingActivity.reminder);
      setColor(editingActivity.color);
    }
  }, [editingActivity]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  function handleSave() {
    if (!title.trim()) {
      setTitleError(true);
      return;
    }
    onSave({ title: title.trim(), description, date, startTime, endTime, color, reminder });
    onClose();
  }

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'rgba(0,0,0,.7)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        width: '100%', maxWidth: 560,
        background: '#0E0E0E',
        border: '1px solid #242424',
        borderRadius: 20,
        boxShadow: '0 32px 80px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,.04)',
        overflow: 'hidden',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #1A1A1A', background: '#0E0E0E', flexShrink: 0 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#ffffff', lineHeight: 1.2, letterSpacing: '-.01em' }}>
            {editingActivity ? 'Editar actividad' : 'Nueva actividad'}
          </div>
          <div style={{ fontSize: 13, color: '#A7ACC2', marginTop: 5 }}>
            {editingActivity ? 'Modifica los detalles de tu actividad.' : 'Completa los detalles de tu actividad.'}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 18, overflowY: 'auto' }}>

          {/* Título */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={labelStyle}>Título <span style={{ color: '#F96D83' }}>*</span></label>
            <input
              style={{ ...inputStyle, borderColor: titleError ? '#F96D83' : '#2A2A2A' }}
              type="text"
              placeholder="Ej. Reunión de equipo"
              value={title}
              onChange={e => { setTitle(e.target.value); setTitleError(false); }}
              onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#8B7CF7'; }}
              onBlur={e => { (e.target as HTMLInputElement).style.borderColor = titleError ? '#F96D83' : '#2A2A2A'; }}
              autoFocus
            />
            {titleError && <span style={{ fontSize: 12, color: '#F96D83' }}>El título es obligatorio.</span>}
          </div>

          {/* Descripción */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={labelStyle}>Descripción</label>
            <textarea
              style={{ ...inputStyle, resize: 'none' }}
              rows={3}
              placeholder="Añade notas o detalles..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = '#8B7CF7'; }}
              onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = '#2A2A2A'; }}
            />
          </div>

          {/* Fecha + horas */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ flex: '1.4', minWidth: 140, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={labelStyle}>Fecha <span style={{ color: '#F96D83' }}>*</span></label>
              <input
                style={inputStyle}
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#8B7CF7'; }}
                onBlur={e => { (e.target as HTMLInputElement).style.borderColor = '#2A2A2A'; }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 100, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={labelStyle}>Hora inicio</label>
              <input
                style={inputStyle}
                type="time"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
                onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#8B7CF7'; }}
                onBlur={e => { (e.target as HTMLInputElement).style.borderColor = '#2A2A2A'; }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 100, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={labelStyle}>Hora fin</label>
              <input
                style={inputStyle}
                type="time"
                value={endTime}
                onChange={e => setEndTime(e.target.value)}
                onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#8B7CF7'; }}
                onBlur={e => { (e.target as HTMLInputElement).style.borderColor = '#2A2A2A'; }}
              />
            </div>
          </div>

          {/* Recordatorio */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={labelStyle}>Recordatorio</label>
            <select
              value={reminder}
              onChange={e => setReminder(e.target.value)}
              style={{
                ...inputStyle,
                appearance: 'none',
                WebkitAppearance: 'none',
                cursor: 'pointer',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23A7ACC2' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 14px center',
                paddingRight: 40,
              }}
            >
              <option value="" style={{ background: '#1C1C1C' }}>Sin recordatorio</option>
              <option value="5 minutos antes" style={{ background: '#1C1C1C' }}>5 minutos antes</option>
              <option value="15 minutos antes" style={{ background: '#1C1C1C' }}>15 minutos antes</option>
              <option value="30 minutos antes" style={{ background: '#1C1C1C' }}>30 minutos antes</option>
              <option value="1 hora antes" style={{ background: '#1C1C1C' }}>1 hora antes</option>
              <option value="1 día antes" style={{ background: '#1C1C1C' }}>1 día antes</option>
            </select>
          </div>

          {/* Color picker */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <label style={labelStyle}>Color</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {MODAL_COLORS.map(({ key, hex }) => {
                const isSelected = color === key;
                return (
                  <button
                    key={key}
                    onClick={() => setColor(key)}
                    style={{
                      width: 30, height: 30, borderRadius: '50%',
                      background: hex, flexShrink: 0,
                      border: 'none', cursor: 'pointer',
                      outline: 'none',
                      boxShadow: isSelected ? `0 0 0 2.5px #0E0E0E, 0 0 0 4.5px ${hex}` : 'none',
                      transform: isSelected ? 'scale(1)' : 'scale(1)',
                      transition: 'transform .15s, box-shadow .15s',
                    }}
                    onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.transform = 'scale(1.14)'; }}
                    onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
                    title={key}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 24px 24px', display: 'flex', gap: 12, borderTop: '1px solid #1A1A1A', flexShrink: 0 }}>
          <button
            onClick={onClose}
            style={{
              flex: '0 0 auto', padding: '13px 24px',
              background: 'rgba(255,255,255,.05)', border: '1px solid #2A2A2A',
              borderRadius: 12, color: '#ffffff',
              fontSize: 14, fontWeight: 600, cursor: 'pointer', outline: 'none',
              transition: 'background .15s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.1)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.05)'; }}
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 1, padding: '13px 24px',
              background: '#ffffff', border: 'none',
              borderRadius: 12, color: '#0F1020',
              fontSize: 14, fontWeight: 700, cursor: 'pointer', outline: 'none',
              transition: 'background .15s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#e8e8e8'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; }}
          >
            {editingActivity ? 'Guardar cambios' : 'Guardar actividad'}
          </button>
        </div>
      </div>
    </div>
  );
}
