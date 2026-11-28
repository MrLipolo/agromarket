import { http, HttpResponse } from 'msw';

export const products = [
  { id: 1, name: 'Мёд гречишный', price: 3500, category: 'Мёд', image: '', stock: 20 },
  { id: 2, name: 'Картофель молодой', price: 250, category: 'Овощи', image: '', stock: 20 },
];

export const handlers = [
  http.get('*/api/products', () => HttpResponse.json(products)),
  http.post('*/api/auth/login', async ({ request }) => {
    const { password } = await request.json();
    if (password === 'secret123') {
      return HttpResponse.json({ user: { id: 1, name: 'Фермер', role: 'buyer' }, token: 'test-token' });
    }
    return HttpResponse.json({ error: 'Неверный email или пароль' }, { status: 401 });
  }),
  http.post('*/api/auth/register', () => HttpResponse.json({ error: 'Ошибка проверки данных' }, { status: 400 })),
  http.post('*/api/orders', () => HttpResponse.json({ id: 1 }, { status: 201 })),
  http.post('*/api/orders/checkout', () => HttpResponse.json({ id: 12, total: 3500 }, { status: 201 })),
];
