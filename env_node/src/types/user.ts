export interface IUser {
  name: string;
  surname: string;
  username: string;
  email: string;
  password: string;
  phone: string;
}

export interface FindUser {
  userId: number;
  email: string;
  password: string;
}