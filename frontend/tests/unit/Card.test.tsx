import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Card from '@/components/card/Card';
import type { CardData } from '@/lib/types';

const { mockDispatch, mockOpenCard } = vi.hoisted(() => ({
  mockDispatch: vi.fn(),
  mockOpenCard: vi.fn(),
}));

vi.mock('@/context/BoardContext', () => ({
  useBoardContext: () => ({
    dispatch: mockDispatch,
    openCard: mockOpenCard,
    closeCard: vi.fn(),
    activeCard: null,
    state: [],
  }),
}));

const card: CardData = { id: 'c1', title: 'Test card', details: 'Some details' };

describe('Card', () => {
  it('renders the card title', () => {
    render(<Card card={card} columnId="col-1" />);
    expect(screen.getByText('Test card')).toBeInTheDocument();
  });

  it('renders the card details', () => {
    render(<Card card={card} columnId="col-1" />);
    expect(screen.getByText('Some details')).toBeInTheDocument();
  });

  it('calls openCard with card and columnId when the card body is clicked', () => {
    render(<Card card={card} columnId="col-1" />);
    fireEvent.click(screen.getByTestId('card-c1'));
    expect(mockOpenCard).toHaveBeenCalledWith(card, 'col-1');
  });

  it('dispatches DELETE_CARD when the delete button is clicked', () => {
    render(<Card card={card} columnId="col-1" />);
    fireEvent.click(screen.getByTestId('delete-card-c1'));
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'DELETE_CARD',
      columnId: 'col-1',
      cardId: 'c1',
    });
  });

  it('does not call openCard when the delete button is clicked', () => {
    mockOpenCard.mockClear();
    render(<Card card={card} columnId="col-1" />);
    fireEvent.click(screen.getByTestId('delete-card-c1'));
    expect(mockOpenCard).not.toHaveBeenCalled();
  });
});
