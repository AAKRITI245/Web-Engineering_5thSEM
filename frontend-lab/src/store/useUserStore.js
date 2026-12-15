
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useUserStore = create(
  persist(
    (set) => ({
      search: "",
      viewMode: "grid",

      setSearch: (search) => set({ search }),
      setViewMode: (viewMode) => set({ viewMode }),
    }),
    {
      name: "user-preferences",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useUserStore;
