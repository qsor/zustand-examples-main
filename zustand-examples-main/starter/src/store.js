import { create } from 'zustand';

export const useAppStore = create((set) => ({
  count: 0,
  step: 1,
  increment: () => set((state) => ({ count: state.count + state.step })),
  reset: () => set({ count: 0, step: 1 }),
  setStep: (value) => set({ step: value }),
}));