"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let ItemsService = class ItemsService {
    items = [
        {
            id: (0, crypto_1.randomUUID)(),
            title: 'The Witcher 3: Wild Hunt',
            genre: 'RPG',
            description: 'Приключенческая ролевая игра в открытом мире.',
        },
        {
            id: (0, crypto_1.randomUUID)(),
            title: 'Minecraft',
            genre: 'Sandbox',
            description: 'Игра с открытым миром и возможностью строительства.',
        },
        {
            id: (0, crypto_1.randomUUID)(),
            title: 'Cyberpunk 2077',
            genre: 'Action RPG',
            description: 'Ролевая игра в футуристическом Найт-Сити.',
        },
    ];
    findAll() {
        return this.items;
    }
    create(dto) {
        const title = dto.title?.trim();
        if (!title) {
            throw new common_1.BadRequestException('Название игры не может быть пустым');
        }
        const item = {
            id: (0, crypto_1.randomUUID)(),
            title,
            genre: dto.genre?.trim() || 'Не указан',
            description: dto.description?.trim() || '',
        };
        this.items.push(item);
        return item;
    }
    remove(id) {
        const itemIndex = this.items.findIndex((item) => item.id === id);
        if (itemIndex === -1) {
            throw new common_1.NotFoundException('Игра с таким ID не найдена');
        }
        this.items.splice(itemIndex, 1);
        return {
            message: 'Игра успешно удалена',
        };
    }
};
exports.ItemsService = ItemsService;
exports.ItemsService = ItemsService = __decorate([
    (0, common_1.Injectable)()
], ItemsService);
//# sourceMappingURL=items.service.js.map