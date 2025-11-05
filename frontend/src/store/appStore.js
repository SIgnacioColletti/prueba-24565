import { create } from 'zustand';

export const useAppStore = create((set) => ({
  sidebarOpen: true,
  loading: false,
  selectedDate: new Date(),
  
  toggleSidebar: () => set((state) => ({ 
    sidebarOpen: !state.sidebarOpen 
  })),
  
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  setLoading: (loading) => set({ loading }),
  
  setSelectedDate: (date) => set({ selectedDate: date }),
}));
