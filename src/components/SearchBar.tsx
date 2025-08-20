import useStore from "../store/useStore";

// type Props = {
//   filterfunction: (event: React.ChangeEvent<HTMLInputElement>) => void;
// };

// const SearchBar = ({ filterfunction }: Props) => {
const SearchBar = () => {
  const activeItem = useStore((state) => state.activeItem);
  const searchTerm = useStore((state) => state.searchTerm);
  const setSearchTerm = useStore((state) => state.setSearchTerm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    // filterfunction(e);
  };
  return (
    <div>
      <input
        type="text"
        placeholder="search"
        value={searchTerm}
        onChange={handleChange}
        className={`w-[40vw] border py-2 px-3 my-5 mx-3
              ${activeItem === "advanced" ? " border-purple-500  rounded-2xl text-purple-900 text-sm py-2" : ""}
              `}
      />
    </div>
  );
};

export default SearchBar;
