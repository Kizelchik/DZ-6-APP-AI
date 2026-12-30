import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
export declare class ItemsController {
    private readonly itemsService;
    constructor(itemsService: ItemsService);
    findAll(): import("./items.service").Item[];
    create(dto: CreateItemDto): import("./items.service").Item;
    remove(id: string): {
        message: string;
    };
}
