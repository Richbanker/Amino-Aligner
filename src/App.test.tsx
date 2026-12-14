import { render, screen } from '@testing-library/react';
import './i18n';
import App from './App';

test('shows the workbench with two empty inputs and a disabled submit action', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Amino Aligner' })).toBeVisible();
  expect(screen.getAllByRole('textbox')).toHaveLength(2);
  expect(screen.getByRole('button')).toBeDisabled();
});
