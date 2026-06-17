import { useState, useCallback } from 'react';
import { initialActivities } from '../data/initialActivities';
import type { Activity, ActivityColorKey } from '../types';

let nextId = initialActivities.length + 1;

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const toggleComplete = useCallback((id: string) => {
    setActivities(prev =>
      prev.map(a => a.id === id ? { ...a, completed: !a.completed } : a)
    );
  }, []);

  const addActivity = useCallback((data: {
    title: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string;
    color: ActivityColorKey;
    reminder: string;
  }) => {
    const activity: Activity = {
      id: String(nextId++),
      completed: false,
      ...data,
    };
    setActivities(prev => [...prev, activity].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.startTime.localeCompare(b.startTime);
    }));
  }, []);

  const editActivity = useCallback((id: string, data: Partial<Activity>) => {
    setActivities(prev =>
      prev.map(a => a.id === id ? { ...a, ...data } : a)
    );
  }, []);

  const deleteActivity = useCallback((id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  }, []);

  return { activities, toggleComplete, addActivity, editActivity, deleteActivity };
}
