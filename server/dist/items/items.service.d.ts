import { CreateItemDto } from './dto/create-item.dto';
export interface Item {
    id: string;
    title: string;
    genre: string;
    description: string;
}
export declare class ItemsService {
    private items;
    findAll(): Item[];
    create(dto: CreateItemDto): Item;
    remove(id: string): {
        message: string;
    };
}
