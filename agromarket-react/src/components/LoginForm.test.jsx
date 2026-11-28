import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm.jsx';

describe('LoginForm', () => {
  test('показывает поля входа и кнопку', () => {
    render(<LoginForm onLogin={() => {}} />);
    expect(screen.getByPlaceholderText('Email')).toHaveAttribute('type', 'email');
    expect(screen.getByPlaceholderText(/пароль/i)).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled();
  });
  test('пользователь вводит email', async () => {
    const user = userEvent.setup();
    render(<LoginForm onLogin={() => {}} />);
    await user.type(screen.getByPlaceholderText('Email'), 'farmer@agro.kz');
    expect(screen.getByPlaceholderText('Email')).toHaveValue('farmer@agro.kz');
  });
  test('успешный вход передаёт пользователя и токен', async () => {
    const onLogin = vi.fn();
    render(<LoginForm onLogin={onLogin} />);
    await userEvent.type(screen.getByPlaceholderText('Email'), 'farmer@agro.kz');
    await userEvent.type(screen.getByPlaceholderText(/пароль/i), 'secret123');
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    await waitFor(() => expect(onLogin).toHaveBeenCalledWith(expect.objectContaining({ name: 'Фермер' }), 'test-token'));
  });
  test('ошибка 401 отображается пользователю', async () => {
    render(<LoginForm onLogin={() => {}} />);
    await userEvent.type(screen.getByPlaceholderText('Email'), 'x@x.kz');
    await userEvent.type(screen.getByPlaceholderText(/пароль/i), 'wrongpass');
    fireEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Неверный email или пароль')).toBeInTheDocument();
  });
  test('переключается на регистрацию', async () => {
    render(<LoginForm onLogin={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: /нет аккаунта/i }));
    expect(screen.getByRole('heading', { name: 'Регистрация' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Имя')).toBeRequired();
  });
  test('отображает ошибку регистрации 400', async () => {
    render(<LoginForm onLogin={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: /нет аккаунта/i }));
    await userEvent.type(screen.getByPlaceholderText('Имя'), 'Тест');
    await userEvent.type(screen.getByPlaceholderText('Email'), 'x@x.kz');
    await userEvent.type(screen.getByPlaceholderText(/пароль/i), 'password123');
    fireEvent.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));
    expect(await screen.findByText('Ошибка проверки данных')).toBeInTheDocument();
  });
});
