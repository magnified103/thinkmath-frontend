import { create } from 'zustand';

type DownloadFilterStore = {
  tag: any;

  setTag: (tag: any) => void;
};

export const useDownloadFilterStore = create<DownloadFilterStore>(set => ({
  tag: '',
  setTag: tag => set({ tag }),
}));
