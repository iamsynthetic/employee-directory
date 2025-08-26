import useStore from "../store/useStore";

const DarkModeToggle = () => {
  const isDarkMode = useStore((state) => state.isDarkMode);
  const toggleDarkMode = useStore((state) => state.toggleDarkMode);

  return (
    <button
      onClick={toggleDarkMode}
      className={`rounded-2xl text-xs  hover:bg-purple-200 hover:text-black cursor-pointer px-4 h-[2.5rem] justify-center
        ${isDarkMode === true ? "bg-purple-200 text-purple-900 hover:bg-purple-900 hover:text-purple-200" : "text-purple-200 bg-black"}`}
    >
      {isDarkMode ? "LIGHT MODE" : "DARK MODE"}
    </button>
  );
};

export default DarkModeToggle;
