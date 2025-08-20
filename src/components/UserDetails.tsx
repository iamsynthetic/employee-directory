import useStore from "../store/useStore";
import type { User } from "../utils/types";

type Props = {
  theuser: User;
};

const UserDetails = ({ theuser }: Props) => {
  const activeItem = useStore((state) => state.activeItem);
  const setUserDetailsClicked = useStore(
    (state) => state.setUserDetailsClicked,
  );

  return (
    <div className="bg-blue-100 p-5 mb-3 mx-1">
      <div className="flex w-full">
        <img
          src={theuser.image}
          alt="user profile image"
          className="border mb-3"
        />
        {activeItem === "basic" ? (
          ""
        ) : (
          <div
            className="flex grow justify-end pr-5 cursor-pointer"
            onClick={() => {
              setUserDetailsClicked(false);
            }}
          >
            X
          </div>
        )}
      </div>
      <div>
        <span className="font-bold">NAME: </span>
        {theuser.firstName} {theuser.lastName}
      </div>
      <div>
        <span className="font-bold">AGE: </span>
        {theuser.age}
      </div>
      <div>
        <span className="font-bold">EMAIL: </span>
        {theuser.email}
      </div>
      <div>
        <span className="font-bold">PHONE: </span>
        {theuser.phone}
      </div>
      <div>
        <span className="font-bold">ADDRESS: </span>
        {theuser.address.address}, {theuser.address.city}{" "}
        {theuser.address.state} {theuser.address.postalCode}
      </div>
      <div>
        <span className="font-bold">DEPARTMENT: </span>
        {theuser.company.department}
      </div>
      <div>
        <span className="font-bold">TITLE: </span>
        {theuser.company.title}
      </div>
      <div>
        <span className="font-bold">ROLE: </span>
        {theuser.role}
      </div>
      <div>
        <span className="font-bold">BLOODTYPE: </span>
        {theuser.bloodGroup}
      </div>
      <div>
        <span className="font-bold">HEIGHT: </span>
        {theuser.height}
      </div>
      <div>
        <span className="font-bold">WEIGHT: </span>
        {theuser.weight}
      </div>
      <div>
        <span className="font-bold">HAIR COLOR: </span>
        {theuser.hair.color}
      </div>
      <div>
        <span className="font-bold">HAIR TYPE: </span>
        {theuser.hair.type}
      </div>
    </div>
  );
};

export default UserDetails;
