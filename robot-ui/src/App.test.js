import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Techblooms landing heading', async () => {
  render(<App />);
  const heading = await screen.findByText(/Discover Innovation in Techblooms/i);
  expect(heading).toBeInTheDocument();
});
