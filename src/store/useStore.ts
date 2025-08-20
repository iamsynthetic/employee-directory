import { create } from "zustand";
import type { User } from "../utils/types";

interface storeState {
  activeItem: string | null;
  setActiveItem: (item: string) => void;

  searchTerm: string;
  setSearchTerm: (term: string) => void;

  filteredUsers: User[];
  setFilteredUsers: (users: User[]) => void;

  userdetailsclicked: boolean;
  userdetailsid: User | null;
  setUserDetailsClicked: (clicked: boolean) => void;
  setUserDetailsId: (user: User) => void;
}

const useStore = create<storeState>((set) => ({
  activeItem: "basic",
  setActiveItem: (item: string) => set({ activeItem: item }),
  // toggleActive: () => set((state) => ({ isActive: !state.isActive })),

  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),

  filteredUsers: [],
  setFilteredUsers: (users: User[]) => set({ filteredUsers: users }),

  userdetailsclicked: false,
  userdetailsid: null,
  setUserDetailsClicked: (clicked) => set({ userdetailsclicked: clicked }),
  setUserDetailsId: (user) => set({ userdetailsid: user }),
}));

export default useStore;
