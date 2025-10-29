import { create } from 'zustand';
import { Shift, shifts as initialShifts } from './data/shifts';

interface AppState {
  activePage: string;
  setActivePage: (page: string) => void;
  shifts: Shift[];
  bookShift: (shiftId: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activePage: 'Dashboard',
  setActivePage: (page) => set({ activePage: page }),
  shifts: initialShifts,
  bookShift: (shiftId) =>
    set((state) => ({
      shifts: state.shifts.map((shift) =>
        shift.id === shiftId ? { ...shift, status: 'booked' } : shift
      ),
    })),
}));
