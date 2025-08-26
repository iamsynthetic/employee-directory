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
      <div className="flex justify-end border-b border-purple-300 pt-2 pb-5 m-3 bg-white">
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
          ${activeItem === "enhanced" ? "bg-purple-400" : "bg-purple-200"}
          `}
          onClick={() => {
            setActiveItem("enhanced");
            setSearchTerm("");
            setUserDetailsClicked(false);
          }}
        >
          ENHANCED
        </button>
      </div>
    </>
  );
};

export default MainNav;
