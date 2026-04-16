import { create } from 'zustand';

export type SessionInvalidationState = {
  isSessionInvalidated: boolean;
};

export type SessionInvalidationActions = {
  setSessionInvalidated: (invalidated: boolean) => void;
};

export type SessionInvalidationStore = SessionInvalidationState & SessionInvalidationActions;

export const sessionInvalidationInitState: SessionInvalidationState = {
  isSessionInvalidated: false,
};

export const useSessionInvalidationStore = create<SessionInvalidationStore>(set => ({
  ...sessionInvalidationInitState,
  setSessionInvalidated: (invalidated: boolean) => {
    set({ isSessionInvalidated: invalidated });
  },
}));
