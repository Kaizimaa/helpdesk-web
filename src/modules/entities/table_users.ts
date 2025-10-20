export interface UsersType {
  no: number;
  id: number;
  nip: number;
  name: string;
  phone: string;
  email: string;
  password: string;
  role: {
    id: number;
    name: string;
  };
  organize: {
    department: string;
    region: string;
    branch: string;
  };
}
