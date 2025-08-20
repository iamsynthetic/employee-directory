import useStore from "../store/useStore";

const MainNav = () => {
  const activeItem = useStore((state) => state.activeItem);
  const setActiveItem = useStore((state) => state.setActiveItem);
  const setSearchTerm = useStore((state) => state.setSearchTerm);
  const setUserDetailsClicked = useStore(
    (state) => state.setUserDetailsClicked,
  );

  return (
    <>
      <div className="flex justify-end border-b border-purple-300 p-4 m-3">
        <button
          className={`rounded-2xl text-xs text-purple-900 border border-purple-500 cursor-pointer px-4
          ${activeItem === "basic" ? "bg-purple-400" : "bg-purple-200"}
          `}
          onClick={() => {
            setActiveItem("basic");
            setSearchTerm("");
            setUserDetailsClicked(false);
          }}
        >
          BASIC
        </button>
        <div className="mx-3 text-purple-300">|</div>
        <button
          className={`rounded-2xl text-xs text-purple-900 border border-purple-500 cursor-pointer px-4
          ${activeItem === "advanced" ? "bg-purple-400" : "bg-purple-200"}
          `}
          onClick={() => {
            setActiveItem("advanced");
            setSearchTerm("");
            setUserDetailsClicked(false);
          }}
        >
          ADVANCED
        </button>
      </div>
    </>
  );
};

export default MainNav;
