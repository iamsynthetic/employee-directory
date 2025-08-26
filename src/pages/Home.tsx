import { useEffect } from "react";
import axios from "axios";
import useStore from "../store/useStore";
import SearchBar from "../components/SearchBar";
import SortingBtns from "../components/SortingBtns";
import UserList from "../components/UserList";
import UserDetails from "../components/UserDetails";
import MainNav from "../components/MainNav";
import DarkModeToggle from "../components/DarkModeToggle";
import Footer from "../components/Footer";

function App() {
  const users = useStore((state) => state.users);
  const setUsers = useStore((state) => state.setUsers);
  const searchTerm = useStore((state) => state.searchTerm);
  const filteredUsers = useStore((state) => state.filteredUsers);
  const setFilteredUsers = useStore((state) => state.setFilteredUsers);
  const sortType = useStore((state) => state.sortType);
  const genderFilter = useStore((state) => state.genderFilter);
  const userdetailsclicked = useStore((state) => state.userdetailsclicked);
  const userdetailsid = useStore((state) => state.userdetailsid);
  const activeItem = useStore((state) => state.activeItem);

  const setDarkMode = useStore((state) => state.setDarkMode);
  const isDarkMode = useStore((state) => state.isDarkMode);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    setDarkMode(theme === "dark");
  }, [setDarkMode]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((response) => {
        setUsers(response.data.users);
      })
      .catch((error) => {
        console.log(error, "error");
      });
  }, [setFilteredUsers, setUsers]);

  useEffect(() => {
    let result = [...users];

    if (searchTerm.trim() !== "") {
      result = result.filter(
        (user) =>
          user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.lastName.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (genderFilter !== "all") {
      result = result.filter(
        (user) => user.gender.toLowerCase() === genderFilter,
      );
    }

    if (sortType === "name") {
      result.sort((a, b) => a.firstName.localeCompare(b.firstName));
    } else if (sortType === "age") {
      result.sort((a, b) => a.age - b.age);
    }

    setFilteredUsers(result);
  }, [searchTerm, genderFilter, sortType, users, setFilteredUsers]);

  return (
    <div
      className={`${activeItem === "enhanced" && isDarkMode === true ? "bg-black text-white" : "bg-white text-black"}`}
    >
      <div className="w-full h-[65px] bg-white fixed z-50">
        <MainNav />
      </div>
      <div className="pl-3 pt-[105px]">EMPLOYEE DIRECTORY</div>
      <div className="w-full z-10">
        {userdetailsclicked && userdetailsid && (
          <div className="fixed z-10 inset-0 flex justify-center mt-[65px]">
            {/* Backdrop */}
            <div className="absolute inset-0"></div>

            {/* Modal */}
            <div className="relative w-full rounded-lg">
              <UserDetails theuser={userdetailsid} />
            </div>
          </div>
        )}

        <div className="xs:invisible md:visible flex mt-6">
          {activeItem === "enhanced" && (
            <div className="flex items-center w-full">
              <SortingBtns />
            </div>
          )}
          <div
            className={`${activeItem === "enhanced" ? "flex ml-3 justify-center w-full" : ""}`}
          >
            <SearchBar />
          </div>
          {activeItem === "enhanced" && (
            <div className="flex mr-3 justify-end items-center w-full">
              <DarkModeToggle />
            </div>
          )}
        </div>

        <div className="xs:visible md:invisible flex flex-col w-full">
          <div
            className={`${activeItem === "enhanced" ? "flex justify-center" : ""}`}
          >
            <SearchBar />
          </div>
          <div id="filter-darkmode-group" className="flex">
            {activeItem === "enhanced" && (
              <div className="flex items-center w-full">
                <SortingBtns />
              </div>
            )}
            {activeItem === "enhanced" && (
              <div className="flex mr-3 justify-end items-center w-full">
                <DarkModeToggle />
              </div>
            )}
          </div>
        </div>

        <UserList theusers={filteredUsers} />
      </div>
      {activeItem === "enhanced" && <Footer />}
    </div>
  );
}

export default App;
