import { useState } from 'react';
import { apiFetch } from '../api.js';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, setQuantity, remove, clear } = useCart();
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  async function checkout(event) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const order = await apiFetch('/orders/checkout', {
        method: 'POST', body: JSON.stringify({ address, items: items.map(({ id, quantity }) => ({ productId: id, quantity })) }),
      });
      clear(); setMessage(`Заказ №${order.id} оформлен на сумму ${order.total} ₸`);
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  return <section className="cart-section" aria-label="Корзина">
    <h2>Корзина</h2>
    {items.length === 0 ? <p>Корзина пуста</p> : <>
      <ul>{items.map((item) => <li key={item.id}>{item.name} — {item.price} ₸ ×
        <input aria-label={`Количество: ${item.name}`} type="number" min="1" max={item.stock} value={item.quantity}
          onChange={(event) => setQuantity(item.id, Number(event.target.value))} />
        <button type="button" onClick={() => remove(item.id)}>Убрать</button>
      </li>)}</ul>
      <p>Итого: {total} ₸</p>
      <form onSubmit={checkout}>
        <label htmlFor="delivery-address">Адрес доставки</label>
        <input id="delivery-address" minLength="5" required value={address} onChange={(event) => setAddress(event.target.value)} />
        <button type="submit" disabled={busy}>{busy ? 'Оформление…' : 'Оформить заказ'}</button>
      </form>
    </>}
    {message && <p role="status">{message}</p>}
  </section>;
}
