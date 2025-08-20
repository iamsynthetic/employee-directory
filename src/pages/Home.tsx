import { useEffect, useState } from "react";
import axios from "axios";
// import styles from "../index.css";
import useStore from "../store/useStore";
import type { User } from "../utils/types";
import SearchBar from "../components/SearchBar";
import UserList from "../components/UserList";
import UserDetails from "../components/UserDetails";
import MainNav from "../components/MainNav";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  // const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  // const [users, setUsers] = useState([])
  //
  const searchTerm = useStore((state) => state.searchTerm);
  const filteredUsers = useStore((state) => state.filteredUsers);
  const setFilteredUsers = useStore((state) => state.setFilteredUsers);

  const userdetailsclicked = useStore((state) => state.userdetailsclicked);
  const userdetailsid = useStore((state) => state.userdetailsid);
  // const setUserDetailsClicked = useStore((state) => state.setUserDetailsClicked);

  useEffect(() => {
    axios
      //.get("https://jsonplaceholder.typicode.com/users")
      .get("https://dummyjson.com/users")
      .then((response) => {
        console.log("data is: " + JSON.stringify(response.data.users));
        setUsers(response.data.users);
        setFilteredUsers(response.data.users);
      })
      .catch((error) => {
        console.log(error, "error");
      });
  }, [setFilteredUsers]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(
        (user) =>
          user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.lastName.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredUsers(filtered);
    }
  }, [searchTerm, users, setFilteredUsers]);

  // const filterFunction = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const search = event.target.value.toLowerCase();

  //   if (search.trim() === "") {
  //     alert("search is empty now");
  //     setFilteredUsers(users);
  //     return;
  //   }
  //   setFilteredUsers(
  //     users.filter(
  //       (user) =>
  //         user.firstName.toLowerCase().includes(search) ||
  //         user.lastName.toLowerCase().includes(search),
  //     ),
  //   );
  // };

  //sets it up like a modal
  // <div className="fixed z-10 inset-0 flex items-center justify-center">
  // {/* Backdrop */}
  //   <div className="absolute inset-0 bg-black/50"></div>

  //   {/* Modal */}
  //   <div className="relative w-[calc(100%-4rem)] rounded-lg p-4">
  //     <UserDetails theuser={userdetailsid} />
  //   </div>
  // </div>

  // this allow you to have the components height be the size of the actual document
  // <div className="w-full relative min-h-screen">
  //     <div
  //       className="absolute inset-x-3 bg-blue-100 z-50"
  //       style={{ minHeight: document.body.scrollHeight }}
  //     >
  //       <UserDetails theuser={userdetailsid} />
  //     </div>
  //</div>
  //
  return (
    <>
      <div className="w-full">
        <MainNav />
      </div>
      <div className="w-full">
        {userdetailsclicked && userdetailsid && (
          <div className="fixed z-10 inset-0 flex items-center justify-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Modal */}
            <div className="relative w-[calc(100%-4rem)] rounded-lg p-4">
              <UserDetails theuser={userdetailsid} />
            </div>
          </div>
        )}
        <SearchBar />
        <UserList theusers={filteredUsers} />
      </div>
    </>
  );
}

export default App;
