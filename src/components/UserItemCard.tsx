import type { UserWithImageIndex } from "../utils/types";
import useStore from "../store/useStore";

type Props = {
  theuser: UserWithImageIndex;
};

const UserItemCard = ({ theuser }: Props) => {
  const setUserDetailsClicked = useStore(
    (state) => state.setUserDetailsClicked,
  );
  const setUserDetailsId = useStore((state) => state.setUserDetailsId);
  const isDarkMode = useStore((state) => state.isDarkMode);

  return (
    <>
      <div
        className={`flex flex-col p-3 w-full
 ${isDarkMode === true ? " bg-black border border-purple-200" : " bg-purple-200"}
          `}
      >
        <img
          src={`/profile-images/${theuser.gender.toLowerCase()}-${theuser.imageIndex}.png`}
          alt={String(theuser.firstName)}
          className="bg-gray-800 cursor-pointer"
          onClick={() => {
            setUserDetailsId(theuser);
            setUserDetailsClicked(true);
          }}
        />
        <div id="bottom-info-block" className="flex w-full mt-2">
          <img
            src={theuser.image}
            alt={String(theuser.id)}
            className="bg-black w-7 h-7 rounded-full pr-2"
          />
          <div className="flex flex-col pl-2">
            <div className="font-bold text-sm">
              {theuser.firstName} {theuser.lastName}
            </div>
            <div
              className={`text-xs -mb-3
              ${isDarkMode === true ? " text-gray-400" : "text-gray-600"}

              `}
            >
              {theuser.company.title}
            </div>
          </div>
          <div className="flex grow justify-end mt-[4px]">
            <button
              className={`rounded-lg text-[10px] hover:bg-purple-300 hover:text-black cursor-pointer px-1 py-1 justify-center w-20 h-7

              ${isDarkMode === true ? " bg-purple-200 text-black hover:bg-purple-600 hover:text-gray-200" : "bg-black  text-white hover:border hover:border-purple-400"}
              `}
              onClick={() => {
                setUserDetailsId(theuser);
                setUserDetailsClicked(true);
              }}
            >
              + DETAILS
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserItemCard;
