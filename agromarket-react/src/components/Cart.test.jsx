import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartProvider, useCart } from '../context/CartContext.jsx';
import Cart from './Cart.jsx';

function CartWithItem() {
  const { add } = useCart();
  return <><button onClick={() => add({ id: 1, name: 'Мёд', price: 3500, stock: 3 })}>Положить мёд</button><Cart /></>;
}

describe('Cart', () => {
  test('показывает пустое состояние', () => {
    render(<CartProvider><Cart /></CartProvider>);
    expect(screen.getByText('Корзина пуста')).toBeInTheDocument();
  });
  test('считает итог и оформляет заказ', async () => {
    const user = userEvent.setup();
    render(<CartProvider><CartWithItem /></CartProvider>);
    await user.click(screen.getByRole('button', { name: 'Положить мёд' }));
    expect(screen.getByText('Итого: 3500 ₸')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Адрес доставки'), 'Алматы, Абая 10');
    await user.click(screen.getByRole('button', { name: 'Оформить заказ' }));
    expect(await screen.findByText('Заказ №12 оформлен на сумму 3500 ₸')).toBeInTheDocument();
  });
});
