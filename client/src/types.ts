
export interface Item {
  id: string;
  title: string;
  genre: string;
  description: string;
}

export interface CreateItemDto {
  title: string;
  genre: string;
  description: string;
}
