export type Address = {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
};

export type Company = {
  department: string;
  title: string;
};

export type User = {
  id: number;
  image: string;
  username: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  address: Address;
  company: Company;
  role: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
};
