import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Board from '@/components/board/Board';

describe('Board', () => {
  it('renders 5 columns', () => {
    render(<Board />);
    expect(screen.getByTestId('column-col-1')).toBeInTheDocument();
    expect(screen.getByTestId('column-col-2')).toBeInTheDocument();
    expect(screen.getByTestId('column-col-3')).toBeInTheDocument();
    expect(screen.getByTestId('column-col-4')).toBeInTheDocument();
    expect(screen.getByTestId('column-col-5')).toBeInTheDocument();
  });

  it('renders dummy cards on load', () => {
    render(<Board />);
    expect(screen.getByText('Define user personas')).toBeInTheDocument();
    expect(screen.getByText('Project kickoff meeting')).toBeInTheDocument();
  });

  it('clicking a card opens the modal', () => {
    render(<Board />);
    fireEvent.click(screen.getByTestId('card-card-1'));
    expect(screen.getByTestId('modal-overlay')).toBeInTheDocument();
  });

  it('closing the modal removes it from the DOM', () => {
    render(<Board />);
    fireEvent.click(screen.getByTestId('card-card-1'));
    fireEvent.click(screen.getByTestId('modal-cancel-btn'));
    expect(screen.queryByTestId('modal-overlay')).not.toBeInTheDocument();
  });
});
