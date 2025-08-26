import { create } from "zustand";
import type { User, UserWithImageIndex } from "../utils/types";

interface storeState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;

  users: User[];
  setUsers: (users: User[]) => void;
  filteredUsers: User[];
  setFilteredUsers: (users: User[]) => void;

  activeItem: string | null;
  setActiveItem: (item: string) => void;

  searchTerm: string;
  setSearchTerm: (term: string) => void;

  activeSortBtn: string | null;
  setActiveSortBtn: (item: string) => void;
  sortType: string;
  genderFilter: string;
  setSortType: (type: string) => void;
  setGenderFilter: (type: string) => void;

  userdetailsclicked: boolean;
  userdetailsid: UserWithImageIndex | null;
  setUserDetailsClicked: (clicked: boolean) => void;
  setUserDetailsId: (user: UserWithImageIndex) => void;
}

const useStore = create<storeState>((set) => ({
  isDarkMode: false,
  toggleDarkMode: () =>
    set((state) => {
      const newMode = !state.isDarkMode;
      if (newMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("theme", newMode ? "dark" : "light");
      return { isDarkMode: newMode };
    }),
  setDarkMode: (value: boolean) => {
    set({ isDarkMode: value });
    localStorage.setItem("theme", value ? "dark" : "light");
    document.documentElement.classList.toggle("dark", value);
  },
  users: [],
  setUsers: (users: User[]) => {
    let maleIndex = 0;
    let femaleIndex = 0;

    const usersWithIndex = users.map((user) => {
      const gender = user.gender.toLowerCase();
      const imageIndex =
        gender === "male"
          ? ++maleIndex
          : gender === "female"
            ? ++femaleIndex
            : 0;

      return { ...user, imageIndex };
    });
    set({ users: usersWithIndex, filteredUsers: usersWithIndex });
  },
  filteredUsers: [],
  setFilteredUsers: (users: User[]) => set({ filteredUsers: users }),

  activeItem: "basic",
  setActiveItem: (item: string) => set({ activeItem: item }),

  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),

  activeSortBtn: "showall",
  setActiveSortBtn: (item: string) => set({ activeSortBtn: item }),
  sortType: "default",
  genderFilter: "all",
  setSortType: (type: string) => set({ sortType: type }),
  setGenderFilter: (gender) => set({ genderFilter: gender }),

  userdetailsclicked: false,
  userdetailsid: null,
  setUserDetailsClicked: (clicked) => set({ userdetailsclicked: clicked }),
  setUserDetailsId: (UserWithImageIndex) =>
    set({ userdetailsid: UserWithImageIndex }),
}));

export default useStore;
