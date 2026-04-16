import { create } from 'zustand';

type SidebarStore = {
  path: string;
  background: string;
  setPath: (path: string) => void;
  setBackground: (background: string) => void;
};

export const useSidebarStore = create<SidebarStore>(set => ({
  path: '/dashboard/challanges',
  background: '#ffffff',
  setPath: path => set({ path }),
  setBackground: background => set({ background }),
}));
