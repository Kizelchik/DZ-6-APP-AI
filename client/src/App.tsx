
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

import type {
  Item,
  CreateItemDto,
} from './types';

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [search, setSearch] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Получение коллекции с сервера
  const loadItems = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/items');

      if (!response.ok) {
        throw new Error(
          'Не удалось получить коллекцию игр.',
        );
      }

      const data: Item[] = await response.json();

      setItems(data);
    } catch {
      setError(
        'Не удалось подключиться к серверу. Проверь, запущен ли NestJS.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Первоначальная загрузка
  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  // Добавление игры
  async function addItem(dto: CreateItemDto) {
    const response = await fetch('/api/items', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify(dto),
    });

    if (!response.ok) {
      const result = await response
        .json()
        .catch(() => null);

      throw new Error(
        result?.message ||
        'Не удалось добавить игру.',
      );
    }

    const newItem: Item = await response.json();

    setItems((previousItems) => [
      ...previousItems,
      newItem,
    ]);
  }

  // Удаление игры
  async function deleteItem(id: string) {
    const confirmed = window.confirm(
      'Ты действительно хочешь удалить эту игру?',
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/items/${id}`,
        {
          method: 'DELETE',
        },
      );

      if (!response.ok) {
        const result = await response
          .json()
          .catch(() => null);

        throw new Error(
          result?.message ||
          'Не удалось удалить игру.',
        );
      }

      setItems((previousItems) =>
        previousItems.filter(
          (item) => item.id !== id,
        ),
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Не удалось удалить игру.';

      window.alert(message);
    }
  }

  // Поиск игр
  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return items;
    }

    return items.filter((item) =>
      [
        item.title,
        item.genre,
        item.description,
      ].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [items, search]);

  return (
    <div className="app">

      {/* Шапка сайта */}
      <header className="header">
        <div className="header-content">

          <div className="logo">
            <span className="logo-icon">
              🎮
            </span>

            <span>GameShelf</span>
          </div>

          <p>
            Твоя игровая коллекция в одном месте
          </p>

        </div>
      </header>

      <main className="main-content">

        {/* Приветственный блок */}
        <section className="welcome-section">

          <div>
            <span className="section-label">
              МОЯ БИБЛИОТЕКА
            </span>

            <h1>Игровая коллекция</h1>

            <p>
              Храни любимые игры, добавляй новые и
              находи нужные в своей библиотеке.
            </p>
          </div>

          <div className="game-counter">
            <span>{items.length}</span>

            <small>Игр в коллекции</small>
          </div>

        </section>

        <div className="content-layout">

          {/* Форма добавления */}
          <aside className="sidebar">
            <ItemForm onAdd={addItem} />
          </aside>

          {/* Коллекция игр */}
          <section className="collection-section">

            <div className="collection-heading">

              <div>
                <h2>Моя коллекция</h2>

                <p>
                  Все сохранённые видеоигры
                </p>
              </div>

              <span className="total-count">
                {filteredItems.length} игр
              </span>

            </div>

            {/* Поиск */}
            <div className="search-box">

              <span>⌕</span>

              <input
                type="search"
                placeholder="Поиск по названию, жанру или описанию..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

            </div>

            {/* Результаты поиска и список */}
            {!isLoading &&
            !error &&
            filteredItems.length === 0 &&
            items.length > 0 ? (

              <div className="empty-message">
                <h3>Ничего не найдено</h3>

                <p>
                  Попробуй изменить поисковый запрос.
                </p>
              </div>

            ) : (

              <ItemList
                items={filteredItems}
                isLoading={isLoading}
                error={error}
                onRetry={() => void loadItems()}
                onDelete={deleteItem}
              />

            )}

          </section>

        </div>
      </main>

      {/* Подвал */}
      <footer className="footer">
        GameShelf © 2026 · Учебный проект React + NestJS
      </footer>

    </div>
  );
}

export default App;
