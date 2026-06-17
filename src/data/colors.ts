import type { ActivityColorKey } from '../types';

export interface ColorConfig {
  gradient: string;
  hoverBorder: string;
  bg: string;       // rgba for completed bg strip
  hex: string;      // modal picker hex
}

export const COLOR_MAP: Record<ActivityColorKey, ColorConfig> = {
  cyan:    { gradient: 'linear-gradient(180deg,#06B6D4,#0891B2)', hoverBorder: 'rgba(6,182,212,.45)',   bg: 'rgba(6,182,212,.12)',   hex: '#06B6D4' },
  blue:    { gradient: 'linear-gradient(180deg,#3B82F6,#2563EB)', hoverBorder: 'rgba(59,130,246,.45)',  bg: 'rgba(59,130,246,.15)',  hex: '#3B82F6' },
  green:   { gradient: 'linear-gradient(180deg,#10B981,#059669)', hoverBorder: 'rgba(16,185,129,.45)',  bg: 'rgba(16,185,129,.15)',  hex: '#22C55E' },
  purple:  { gradient: 'linear-gradient(180deg,#8B5CF6,#7C3AED)', hoverBorder: 'rgba(139,92,246,.45)', bg: 'rgba(139,92,246,.15)',  hex: '#8B5CF6' },
  pink:    { gradient: 'linear-gradient(180deg,#EC4899,#DB2777)', hoverBorder: 'rgba(236,72,153,.45)',  bg: 'rgba(236,72,153,.15)',  hex: '#EC4899' },
  orange:  { gradient: 'linear-gradient(180deg,#F97316,#EA580C)', hoverBorder: 'rgba(249,115,22,.45)',  bg: 'rgba(249,115,22,.15)',  hex: '#F97316' },
  yellow:  { gradient: 'linear-gradient(180deg,#FACC15,#EAB308)', hoverBorder: 'rgba(250,204,21,.45)',  bg: 'rgba(250,204,21,.15)',  hex: '#FACC15' },
  red:     { gradient: 'linear-gradient(180deg,#EF4444,#DC2626)', hoverBorder: 'rgba(239,68,68,.45)',   bg: 'rgba(239,68,68,.15)',   hex: '#EF4444' },
  teal:    { gradient: 'linear-gradient(180deg,#14B8A6,#0D9488)', hoverBorder: 'rgba(20,184,166,.45)',  bg: 'rgba(20,184,166,.15)',  hex: '#14B8A6' },
  lime:    { gradient: 'linear-gradient(180deg,#84CC16,#65A30D)', hoverBorder: 'rgba(132,204,22,.45)',  bg: 'rgba(132,204,22,.15)',  hex: '#84CC16' },
  indigo:  { gradient: 'linear-gradient(180deg,#6366F1,#4F46E5)', hoverBorder: 'rgba(99,102,241,.45)',  bg: 'rgba(99,102,241,.15)',  hex: '#6366F1' },
  fuchsia: { gradient: 'linear-gradient(180deg,#D946EF,#C026D3)', hoverBorder: 'rgba(217,70,239,.45)',  bg: 'rgba(217,70,239,.15)',  hex: '#D946EF' },
};

export const MODAL_COLORS: { key: ActivityColorKey; hex: string }[] = [
  { key: 'blue',    hex: '#3B82F6' },
  { key: 'teal',    hex: '#38BDF8' },
  { key: 'cyan',    hex: '#14B8A6' },
  { key: 'green',   hex: '#22C55E' },
  { key: 'lime',    hex: '#84CC16' },
  { key: 'yellow',  hex: '#FACC15' },
  { key: 'orange',  hex: '#F97316' },
  { key: 'red',     hex: '#EF4444' },
  { key: 'pink',    hex: '#EC4899' },
  { key: 'fuchsia', hex: '#D946EF' },
  { key: 'purple',  hex: '#8B5CF6' },
  { key: 'indigo',  hex: '#6366F1' },
];
