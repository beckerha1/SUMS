import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import HowToPlay from './HowToPlay';
import Faq from './Faq';

test('renders the SUMS start screen', () => {
  render(<App />);
  expect(screen.getByAltText(/^sums$/i)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /daily number puzzle game/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /play mini sums/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /how to play/i })).toBeInTheDocument();
  const coffee = screen.getByRole('link', { name: /buy me a coffee/i });
  expect(coffee).toHaveAttribute('href', 'https://www.buymeacoffee.com/harrisonbecker');
  expect(coffee).toHaveAttribute('target', '_blank');
  expect(coffee).toHaveAttribute('rel', expect.stringContaining('noopener'));
  expect(screen.queryByRole('img', { name: /puzzled\.online/i })).not.toBeInTheDocument();
});

test('tracks Buy Me a Coffee clicks', () => {
  window.gtag = jest.fn();
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /buy me a coffee/i }));
  expect(window.gtag).toHaveBeenCalledWith('event', 'buy_coffee_click', {
    link_url: 'https://www.buymeacoffee.com/harrisonbecker',
  });
  delete window.gtag;
});

test('how to play page explains the rules', () => {
  render(
    <MemoryRouter>
      <HowToPlay />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: /how to play sums/i })).toBeInTheDocument();
  expect(screen.getByText(/tap a chain of numbers that adds up to it/i)).toBeInTheDocument();
});

test('faq page answers whether SUMS is free', () => {
  render(
    <MemoryRouter>
      <Faq />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: /is sums free to play/i })).toBeInTheDocument();
});
