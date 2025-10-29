import { create } from 'zustand';

interface AppState {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activePage: 'Dashboard',
  setActivePage: (page) => set({ activePage: page }),
}));
