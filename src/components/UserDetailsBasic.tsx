import type { User } from "../utils/types";

type Props = {
  theuser: User;
};

const UserDetailsBasic = ({ theuser }: Props) => {
  return (
    <div className="pt-6 text-black">
      <img src={theuser.image} alt="user profile image" />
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

export default UserDetailsBasic;
