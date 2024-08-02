export type Role = {
    id: number,
    name: RoleName,
    type: RoleType,
    reserved: 1,
}

export enum RoleType {
    employee = 'employee',
    client = 'client',
    root = 'root',
}

export enum RoleName {
    admin = 'Admin',
    employee = 'Employee',
    client = 'Client',
    root = 'Root',
}

export type RoleCreateRequest = {
    name: string,
    type: RoleType,
}