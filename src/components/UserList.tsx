import useStore from "../store/useStore";
import type { User } from "../utils/types";
import UserItemBasic from "./UserItemBasic";
import UserItemCard from "./UserItemCard";

type Props = {
  theusers: User[];
};

const UserList = ({ theusers }: Props) => {
  const activeItem = useStore((state) => state.activeItem);

  return (
    <div
      className={`mx-3 py-3 ${
        activeItem === "basic"
          ? ""
          : "grid gap-3 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-6 6xl:grid-cols-7 justify-between"
      }`}
    >
      {theusers.map((user: User, index: number) => (
        <div key={index}>
          {activeItem === "basic" ? (
            <div className="my-1 py-1  bg-blue-200">
              <UserItemBasic theuser={user} />
            </div>
          ) : (
            <div className="flex grow my-5 bg-red-400">
              {/*<p>test</p>*/}
              <UserItemCard theuser={user} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default UserList;
