export type Manufacturer = {
  created_at: Date;
  description: string;
  id: number;
  image: string;
  name: string;
  updated_at: Date;
};

export type ManufacturerCreateRequest = {
  description: string;
  name: string;
  image: string | null;
};
