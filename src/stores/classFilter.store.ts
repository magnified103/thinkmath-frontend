import { create } from 'zustand';

type ClassFilterStore = {
  tag: any;

  setTag: (tag: any) => void;
};

export const useClassFilterStore = create<ClassFilterStore>(set => ({
  tag: '',
  setTag: tag => set({ tag }),
}));
