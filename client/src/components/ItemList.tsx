
import type { Item } from '../types';

interface ItemListProps {
  items: Item[];
  isLoading: boolean;
  error: string;
  onRetry: () => void;
  onDelete: (id: string) => Promise<void>;
}

function ItemList({
  items,
  isLoading,
  error,
  onRetry,
  onDelete,
}: ItemListProps) {
  // Загрузка
  if (isLoading) {
    return (
      <p className="info-message">
        Загрузка коллекции...
      </p>
    );
  }

  // Ошибка загрузки
  if (error) {
    return (
      <div className="error-panel">
        <p>{error}</p>

        <button
          type="button"
          onClick={onRetry}
        >
          Попробовать снова
        </button>
      </div>
    );
  }

  // Пустая коллекция
  if (items.length === 0) {
    return (
      <div className="empty-message">
        <span>🎮</span>

        <h3>Коллекция пока пуста</h3>

        <p>Добавь свою первую игру!</p>
      </div>
    );
  }

  // Отображение игр
  return (
    <div className="item-grid">
      {items.map((item) => (
        <article
          className="game-card"
          key={item.id}
        >
          <div className="game-card-icon">
            🎮
          </div>

          <div className="game-card-content">
            <span className="game-genre">
              {item.genre}
            </span>

            <h3>{item.title}</h3>

            <p>
              {item.description ||
                'Описание отсутствует.'}
            </p>

            <button
              type="button"
              className="delete-button"
              onClick={() => {
                void onDelete(item.id);
              }}
            >
              Удалить игру
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
