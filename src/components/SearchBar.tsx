import useStore from "../store/useStore";

const SearchBar = () => {
  const activeItem = useStore((state) => state.activeItem);
  const searchTerm = useStore((state) => state.searchTerm);
  const setSearchTerm = useStore((state) => state.setSearchTerm);
  const isDarkMode = useStore((state) => state.isDarkMode);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };
  return (
    <div className="w-full px-3">
      {activeItem === "basic" && (
        <input
          type="text"
          placeholder="search"
          value={searchTerm}
          onChange={handleChange}
          className={`w-[40vw] h-[2.5rem] border py-2 px-3 my-5 mx-3
                `}
        />
      )}

      {activeItem === "enhanced" && (
        <input
          type="text"
          placeholder="search"
          value={searchTerm}
          onChange={handleChange}
          className={`w-full h-[2.5rem] border py-2 px-3 my-5
                ${activeItem === "enhanced" && isDarkMode === true ? "rounded-2xl border-purple-200 text-white text-sm py-2" : "border-purple-500 rounded-2xl text-purple-900 text-sm py-2"}
                `}
        />
      )}
    </div>
  );
};

export default SearchBar;
