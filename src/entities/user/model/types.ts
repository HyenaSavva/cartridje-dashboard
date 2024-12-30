export type UserCredentials = {
  email: string;
  password: string;
  token?: string;
};

export type Token = {
  token: string;
};

export enum UserStates {
  ACTIVE = 'active',
  PENDING = 'pending',
  EMAIL_CONFIRMATION_PENDING = 'email_confirmation_pending',
}

export enum UserThemes {
  LIGHT = 'light',
  DARK = 'dark',
}

export enum Roles {
  Root = 'Root',
}

export enum RoleTypes {
  ROOT = 'root',
  EMPLOYEE = 'employee',
  CLIENT = 'client',
}

export type Credentials = {
  id: number;
  name: string;
  roleId?: number;
  roleName: string;
  roleType: RoleTypes;
  state: UserStates;
  email: string;
};

export type User = {
  token: string | null;
  theme: UserThemes;
  credentials: Credentials | null;
};

export type LoginRequest = {
  email: string;
  password: string;
  remember: boolean;
};

export type SignupRequest = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ResetPasswordRequest = {
  email: string;
  password: string;
  confirmPassword: string;
  token: string;
};

export type ValidateTokenRequest = {
  email: string;
  token: string;
};
