export type UserCredentials = {
  email: string;
  password: string;
  token?: string;
};

export type Token = {
  name: string;
  token: string;
  expire: number;
};

export type User = {
  id: string;
  credentials: { email: string; password: string };
  roles: string[];
  groups: string[];
};

export type LoginRequest = {
  email: string;
  password: string;
};
