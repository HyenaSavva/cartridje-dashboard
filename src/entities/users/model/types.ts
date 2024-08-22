/* eslint-disable boundaries/element-types */
import { UserStates } from '@/entities/user';

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  state: UserStates;
  roleId: number;
};

type Severity = 'success' | 'info' | 'warning' | 'danger' | null | undefined;

export const StatusSeverity: Record<UserStates, Severity> = {
  [UserStates.ACTIVE]: 'success',
  [UserStates.PENDING]: 'info',
  [UserStates.EMAIL_CONFIRMATION_PENDING]: 'warning',
};

export type UserCreateRequest = {
  name: string;
  email: string;
  password: string;
  state: UserStates;
  roleId: number;
};
