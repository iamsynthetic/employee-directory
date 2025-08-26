import type { User } from "../utils/types";
import { useState } from "react";
import UserDetailsBasic from "./UserDetailsBasic";

type Props = {
  theuser: User;
};

const UserItemBasic = ({ theuser }: Props) => {
  const [showDetails, setShowDetails] = useState<boolean>(false);

  return (
    <>
      <div
        className="flex w-full px-3 text-black"
        onClick={() => setShowDetails(!showDetails)}
      >
        <div className="pl-1 py-2">
          {theuser.firstName} {theuser.lastName}
        </div>
        <div className="flex grow justify-end mt-2 pr-1">
          {showDetails && "+" ? "-" : "+"}
        </div>
      </div>
      <div className="flex flex-col w-full px-3">
        {showDetails && <UserDetailsBasic theuser={theuser} />}
      </div>
    </>
  );
};

export default UserItemBasic;
