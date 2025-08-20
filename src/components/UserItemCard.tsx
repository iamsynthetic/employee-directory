import type { User } from "../utils/types";
import useStore from "../store/useStore";

type Props = {
  theuser: User;
};

const UserItemCard = ({ theuser }: Props) => {
  const setUserDetailsClicked = useStore(
    (state) => state.setUserDetailsClicked,
  );
  const setUserDetailsId = useStore((state) => state.setUserDetailsId);

  return (
    <>
      <div className="flex flex-col bg-purple-100 p-3 w-full">
        <img
          src={theuser.image}
          alt={String(theuser.id)}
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
            <div className="text-xs text-gray-600 -mb-3">
              {theuser.company.title}
            </div>
          </div>
          <div className="flex grow justify-end mt-[4px]">
            <button
              className="rounded-lg text-[10px] text-white bg-black hover:bg-purple-600 cursor-pointer px-1 py-1 justify-center w-20 h-7"
              onClick={() => {
                setUserDetailsId(theuser);
                setUserDetailsClicked(true);
              }}
            >
              + DETAILS
            </button>
          </div>
        </div>
        {/*<div className="font-bold text-lg">
          {theuser.firstName} {theuser.lastName}
        </div>
        <div className="flex flex-col">
          <div className="rounded-full w-6 h-6 border">
            <img src={`theuser.image`} alt={`theuser.id`} />
          </div>
          <div className="flex">
            <div className="">{theuser.company.department}</div>
            <div className="text-sm">{theuser.company.title}</div>
          </div>
          <button
            className={`rounded-2xl text-xs text-purple-900 border border-purple-500 cursor-pointer px-4`}
            onClick={() => {
              setUserDetailsId(theuser);
              setUserDetailsClicked(true);
            }}
          >
            MORE DETAILS
          </button>
        </div>*/}
      </div>
    </>
  );
};

export default UserItemCard;
