import { fireEvent, render, screen } from '@testing-library/react';
import ProductCard from './ProductCard.jsx';

const product = { id: 1, name: 'Мёд гречишный', price: 3500, image: '', stock: 4 };

describe('ProductCard', () => {
  test('показывает название и цену', () => {
    render(<ProductCard product={product} onAdd={() => {}} />);
    expect(screen.getByRole('heading', { name: product.name })).toBeInTheDocument();
    expect(screen.getByText('3500 тг')).toBeInTheDocument();
  });
  test('добавляет выбранный товар в корзину', () => {
    const onAdd = vi.fn();
    render(<ProductCard product={product} onAdd={onAdd} />);
    fireEvent.click(screen.getByRole('button', { name: 'В корзину' }));
    expect(onAdd).toHaveBeenCalledWith(product);
  });
  test('показывает отметку для выбранного товара недели', () => {
    render(<ProductCard product={product} onAdd={() => {}} featured />);
    expect(screen.getByText('Товар недели')).toBeInTheDocument();
  });
});
