import { render } from '@testing-library/react';
import { CartProvider } from '../context/CartContext.jsx';

export function renderWithProviders(ui, options) {
  return render(<CartProvider>{ui}</CartProvider>, options);
}
