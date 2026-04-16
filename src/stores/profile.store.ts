import type { User } from '@/types';
import { create } from 'zustand';

export type ProfileDetailState = {
  user: User | null;
};

export type ProfileDetailActions = {
  setUser: (data: User | null) => void;
};

export type ProfileDetailStore = ProfileDetailState & ProfileDetailActions;

export const profileDetailStoreInitState: ProfileDetailState = {
  user: null,
};

export const useProfileDetailStore = create<ProfileDetailStore>(set => ({
  ...profileDetailStoreInitState,
  setUser(data) {
    set(state => ({ ...state, user: data }));
  },
}));
