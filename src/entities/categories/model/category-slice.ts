export type Category = {
  id: number;
  description: string;
  image: string;
  name: string;
};

export type CategoryCreateRequest = {
  description: string;
  image?: string;
  name: string;
};
