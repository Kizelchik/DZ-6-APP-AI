
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CreateItemDto } from '../types';

interface ItemFormProps {
  onAdd: (item: CreateItemDto) => Promise<void>;
}

function ItemForm({ onAdd }: ItemFormProps) {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setError('Введите название игры.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await onAdd({
        title: title.trim(),
        genre: genre.trim(),
        description: description.trim(),
      });

      setTitle('');
      setGenre('');
      setDescription('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Не удалось добавить игру.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>Добавить игру</h2>

      <label htmlFor="title">Название игры *</label>
      <input
        id="title"
        type="text"
        placeholder="Например, Elden Ring"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <label htmlFor="genre">Жанр</label>
      <input
        id="genre"
        type="text"
        placeholder="Например, RPG"
        value={genre}
        onChange={(event) => setGenre(event.target.value)}
      />

      <label htmlFor="description">Описание</label>
      <textarea
        id="description"
        placeholder="Краткое описание игры..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={3}
      />

      {error && <p className="error-message">{error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Добавление...' : 'Добавить игру'}
      </button>
    </form>
  );
}

export default ItemForm;
