import useStore from "../store/useStore";
import TheDropDown from "./TheDropDown";

const SortingBtns = () => {
  const setGenderFilter = useStore((state) => state.setGenderFilter);
  const sortType = useStore((state) => state.sortType);
  const setSortType = useStore((state) => state.setSortType);
  const isDarkMode = useStore((state) => state.isDarkMode);

  const handleSelect = (value: string) => {
    switch (value) {
      case "All":
        setGenderFilter("all");
        setSortType("default");
        break;
      case "Male":
        setGenderFilter("all");
        setGenderFilter("male");
        setSortType("male");
        break;
      case "Female":
        setGenderFilter("all");
        setGenderFilter("female");
        setSortType("female");
        break;
      case "Age":
        setSortType("age");
        break;
      case "Name":
        setSortType("name");
        break;
    }
  };

  return (
    /*  prettier-ignore */
    <div className="flex">
      <TheDropDown
        label="FILTER"
        options={["All", "Male", "Female", "Age", "Name"]}
        onSelect={handleSelect}
      />
      {sortType !== 'default' && (
        <div className="flex items-center">
          <div className={`rounded-2xl text-sm px-3 py-1 ml-2 mr-2 cursor-pointer
          ${isDarkMode === true ? "bg-purple-200 text-purple-900 hover:bg-purple-900 hover:text-purple-200" : "text-purple-200 bg-purple-900 hover:bg-purple-200 hover:text-purple-900"}`}
          onClick={() => {handleSelect('All')}}>{sortType}<span className="ml-3">x</span></div>
        </div>
      )}
    </div>
  );
};

export default SortingBtns;
