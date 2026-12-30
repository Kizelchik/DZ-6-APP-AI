
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { CreateItemDto } from './dto/create-item.dto';

export interface Item {
  id: string;
  title: string;
  genre: string;
  description: string;
}

@Injectable()
export class ItemsService {
  private items: Item[] = [
    {
      id: randomUUID(),
      title: 'The Witcher 3: Wild Hunt',
      genre: 'RPG',
      description: 'Приключенческая ролевая игра в открытом мире.',
    },
    {
      id: randomUUID(),
      title: 'Minecraft',
      genre: 'Sandbox',
      description: 'Игра с открытым миром и возможностью строительства.',
    },
    {
      id: randomUUID(),
      title: 'Cyberpunk 2077',
      genre: 'Action RPG',
      description: 'Ролевая игра в футуристическом Найт-Сити.',
    },
  ];

  findAll(): Item[] {
    return this.items;
  }

  create(dto: CreateItemDto): Item {
    const title = dto.title?.trim();

    if (!title) {
      throw new BadRequestException(
        'Название игры не может быть пустым',
      );
    }

    const item: Item = {
      id: randomUUID(),
      title,
      genre: dto.genre?.trim() || 'Не указан',
      description: dto.description?.trim() || '',
    };

    this.items.push(item);

    return item;
  }

  remove(id: string): { message: string } {
    const itemIndex = this.items.findIndex(
      (item) => item.id === id,
    );

    if (itemIndex === -1) {
      throw new NotFoundException(
        'Игра с таким ID не найдена',
      );
    }

    this.items.splice(itemIndex, 1);

    return {
      message: 'Игра успешно удалена',
    };
  }
}
