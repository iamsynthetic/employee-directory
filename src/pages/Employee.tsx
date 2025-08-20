import { useParams } from "react-router-dom";
import type { User } from "./utils/types";

type Props = {
  employee: User;
};

const Employee = ({ employee }: Props) => {
  const { userid } = useParams();

  return (
    <>
      <div>employee {userid} details</div>;
      <div>employee name: {employee.name}</div>
    </>
  );
};

export default Employee;
