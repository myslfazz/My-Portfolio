import { create } from 'zustand';
import type { PortfolioMode, ProjectItem, SectionId } from '../data/portfolioData';

const hasAutostartParam =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('autostart') === '1';

interface PortfolioStoreState {
  mode: PortfolioMode;
  activeSection: SectionId;
  selectedProject: ProjectItem | null;
  sweepCount: number;
  introDone: boolean;
  setMode: (mode: PortfolioMode) => void;
  toggleMode: () => void;
  setActiveSection: (section: SectionId) => void;
  setSelectedProject: (project: ProjectItem | null) => void;
  completeIntro: () => void;
}

export const usePortfolioStore = create<PortfolioStoreState>((set) => ({
  mode: 'dev',
  activeSection: 'about',
  selectedProject: null,
  sweepCount: 0,
  introDone: hasAutostartParam,

  setMode: (nextMode) =>
    set((state) => {
      if (state.mode === nextMode) return state;
      return {
        mode: nextMode,
        sweepCount: nextMode === 'qa' ? state.sweepCount + 1 : state.sweepCount,
      };
    }),

  toggleMode: () =>
    set((state) => {
      const nextMode: PortfolioMode = state.mode === 'dev' ? 'qa' : 'dev';
      return {
        mode: nextMode,
        sweepCount: nextMode === 'qa' ? state.sweepCount + 1 : state.sweepCount,
      };
    }),

  setActiveSection: (activeSection) => set({ activeSection }),

  setSelectedProject: (selectedProject) => set({ selectedProject }),

  completeIntro: () => set({ introDone: true }),
}));
