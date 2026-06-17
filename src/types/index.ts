export type ActivityColorKey =
  | 'cyan' | 'blue' | 'green' | 'purple' | 'pink'
  | 'orange' | 'yellow' | 'red' | 'teal' | 'lime' | 'indigo' | 'fuchsia';

export interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;       // YYYY-MM-DD
  startTime: string;  // HH:mm  (empty string = no time)
  endTime: string;    // HH:mm  (empty string = no time)
  color: ActivityColorKey;
  completed: boolean;
  reminder: string;
}

export type NavPage = 'inicio' | 'calendario' | 'racha' | 'configuracion';
