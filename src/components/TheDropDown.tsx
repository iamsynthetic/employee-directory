import { useEffect, useRef, useState } from "react";
import useStore from "../store/useStore";

type DropdownProps = {
  label: string;
  options: string[];
  onSelect: (value: string) => void;
};

const TheDropDown = ({ label, options, onSelect }: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDarkMode = useStore((state) => state.isDarkMode);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className={`text-sm cursor-pointer px-4 h-[2.5rem] justify-center
          ${isDarkMode === true ? " text-purple-200 hover:text-purple-400" : "text-purple-900 hover:text-purple-300"}`}
      >
        {label} {!open && "-" ? "+" : "-"}
      </button>

      {open && (
        <div
          className={`absolute z-10 mt-2 ml-4 w-48 shadow-lg ring-1 ring-purple-200 ring-opacity-5
          ${isDarkMode === true ? " bg-black" : "bg-purple-200"}`}
        >
          <ul className="py-1">
            {options.map((option) => (
              <li
                key={option}
                onClick={() => {
                  onSelect(option);
                  setOpen(false);
                }}
                className={`px-4 py-2 text-sm text-black cursor-pointer
                  ${isDarkMode === true ? " text-purple-200 hover:bg-purple-200 hover:text-black" : "text-black hover:bg-purple-900 hover:text-purple-200"}`}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TheDropDown;
