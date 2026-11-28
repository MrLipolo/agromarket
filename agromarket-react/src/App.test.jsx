import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

describe('App каталог', () => {
  test('загружает каталог товаров из API', async () => {
    render(<App />);
    expect(await screen.findByText('Мёд гречишный')).toBeInTheDocument();
    expect(screen.getByText('Картофель молодой')).toBeInTheDocument();
  });
  test('фильтрует товары по поисковому запросу', async () => {
    render(<App />);
    await screen.findByText('Мёд гречишный');
    await userEvent.type(screen.getByPlaceholderText('Поиск товаров...'), 'Картофель');
    expect(screen.getByText('Картофель молодой')).toBeInTheDocument();
    expect(screen.queryByText('Мёд гречишный')).not.toBeInTheDocument();
  });
  test('показывает пустое состояние для несуществующего товара', async () => {
    render(<App />);
    await screen.findByText('Мёд гречишный');
    await userEvent.type(screen.getByPlaceholderText('Поиск товаров...'), 'несуществующий');
    expect(await screen.findByText('Товары не найдены')).toBeInTheDocument();
  });
});
