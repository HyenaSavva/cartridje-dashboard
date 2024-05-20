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
  EMAIL_CONFIRMATION_PENDING = 'email_confirmation_pending',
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
  // roleId: number; not usable in the current state
  roleName: string;
  roleType: RoleTypes;
  state: UserStates;
  email: string;
};

export type User = {
  token: string | null;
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

export type RedirectResponse = {
  redirectTo: string;
};

export type ValidateTokenRequest = {
  email: string;
  token: string;
};
