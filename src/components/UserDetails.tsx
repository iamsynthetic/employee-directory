import useStore from "../store/useStore";
import type { UserWithImageIndex } from "../utils/types";

type Props = {
  theuser: UserWithImageIndex;
};

const UserDetails = ({ theuser }: Props) => {
  const isDarkMode = useStore((state) => state.isDarkMode);
  const setUserDetailsId = useStore((state) => state.setUserDetailsId);
  const setUserDetailsClicked = useStore(
    (state) => state.setUserDetailsClicked,
  );

  return (
    <div
      className={`w-full h-full p-4
        ${isDarkMode === true ? " text-white bg-black" : "text-black bg-white"}
      `}
    >
      <div className="flex flex-col">
        <div className="flex">
          <div
            className="flex grow justify-end pb-1 -mr-1 cursor-pointer"
            onClick={() => {
              setUserDetailsClicked(false);
            }}
          >
            <button
              className={`rounded-lg text-[10px]  hover:bg-purple-200 hover:text-black cursor-pointer px-1 py-1 justify-center w-20 h-7
                ${isDarkMode === true ? "bg-purple-200 text-purple-900 hover:bg-purple-900 hover:text-purple-200" : "text-purple-200 bg-black"}
                `}
              onClick={() => {
                setUserDetailsId(theuser);
                setUserDetailsClicked(true);
              }}
            >
              CLOSE X
            </button>
          </div>
          {/*)}*/}
        </div>

        <div className="grid pt-3">
          <div className="flex xs:flex-col md:flex-row w-full border-b border-purple-300 pb-15">
            <div className="flex xs:flex-row md:flex-col xs:justify-center md:justify-left">
              <div
                className={`relative w-50 h-50 rounded-full overflow-hidden
                ${isDarkMode === true ? " border-black border-4 ring-2 ring-purple-300" : "border-4 border-purple-200 ring-1 ring-purple-400"}
                `}
              >
                <img
                  src={`/profile-images/${theuser.gender.toLowerCase()}-${theuser.imageIndex}.png`}
                  alt="user profile image"
                />
              </div>
            </div>
            <div className="grid grid-cols-12 grow">
              <div className="flex flex-col col-span-12 justify-center pl-6">
                <div className="flex">
                  <div className="pr-40">
                    <div>
                      {theuser.firstName} {theuser.lastName}
                    </div>
                    <div>{theuser.company.title}</div>
                  </div>
                  <div className="pr-6">
                    <div>Employee #</div>
                    <div>Employee Role</div>
                  </div>
                  <div className="">
                    <div>{theuser.ein}</div>
                    <div>{theuser.role}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="pt-6">
              <div className="mb-3 font-bold">BASIC INFORMATION</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col space-y-2">
                  <div>ID</div>
                  <div>NAME</div>
                  <div>EMAIL</div>
                  <div>PHONE</div>
                  <div>GENDER</div>
                  <div>AGE</div>
                  <div>BLOODTYPE</div>
                  <div>HEIGHT</div>
                  <div>WEIGHT</div>
                </div>
                <div className="flex flex-col space-y-2 col-span-2">
                  <div>{theuser.id}</div>
                  <div>
                    {theuser.firstName} {theuser.lastName}
                  </div>
                  <div>{theuser.email}</div>
                  <div>{theuser.phone}</div>
                  <div>{theuser.gender}</div>
                  <div>{theuser.age}</div>
                  <div>{theuser.bloodGroup}</div>
                  <div>{theuser.height}</div>
                  <div>{theuser.weight}</div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="mb-3 font-bold">PROFESSIONAL INFORMATION</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col space-y-2">
                  <div>LEVEL OF EDUCATION</div>
                  <div>SCHOOL</div>
                </div>
                <div className="flex flex-col space-y-2 col-span-2">
                  <div>University</div>
                  <div>{theuser.university}</div>
                </div>
              </div>

              <div className="pt-20 mb-3 font-bold">PERSONAL INFORMATION</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col space-y-2">
                  <div>ADDRESS</div>
                  <div>CITY</div>
                  <div>POSTAL CODE</div>
                </div>
                <div className="flex flex-col space-y-2 col-span-2">
                  <div>{theuser.address.address}</div>
                  <div>{theuser.address.city}</div>
                  <div>{theuser.address.postalCode}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
