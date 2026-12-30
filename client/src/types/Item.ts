export interface Item {
  id: number;
  title: string;
  genre: string;
  description: string;
}

export interface CreateItemDto {
  title: string;
  genre: string;
  description: string;
}