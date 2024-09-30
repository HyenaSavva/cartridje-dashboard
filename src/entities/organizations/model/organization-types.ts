export type Organization = { id: number; inn: string };

export type OrganizationCreateRequest = { inn: string; bic: string; checking: string };
