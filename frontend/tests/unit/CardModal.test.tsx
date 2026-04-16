import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CardModal from '@/components/card/CardModal';
import type { CardData } from '@/lib/types';

const mockCard: CardData = { id: 'c1', title: 'Modal card', details: 'Modal details' };

const { mockDispatch, mockCloseCard } = vi.hoisted(() => ({
  mockDispatch: vi.fn(),
  mockCloseCard: vi.fn(),
}));

vi.mock('@/context/BoardContext', () => ({
  useBoardContext: () => ({
    dispatch: mockDispatch,
    openCard: vi.fn(),
    closeCard: mockCloseCard,
    activeCard: { card: mockCard, columnId: 'col-1' },
    state: [],
  }),
}));

describe('CardModal', () => {
  it('renders with the card title and details', () => {
    render(<CardModal />);
    expect(screen.getByTestId('modal-title-input')).toHaveValue('Modal card');
    expect(screen.getByTestId('modal-details-input')).toHaveValue('Modal details');
  });

  it('dispatches UPDATE_CARD and calls closeCard when Save is clicked', () => {
    render(<CardModal />);
    fireEvent.change(screen.getByTestId('modal-title-input'), { target: { value: 'New title' } });
    fireEvent.click(screen.getByTestId('modal-save-btn'));
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'UPDATE_CARD',
      columnId: 'col-1',
      cardId: 'c1',
      title: 'New title',
      details: 'Modal details',
    });
    expect(mockCloseCard).toHaveBeenCalled();
  });

  it('calls closeCard and does not dispatch when Cancel is clicked', () => {
    mockDispatch.mockClear();
    render(<CardModal />);
    fireEvent.click(screen.getByTestId('modal-cancel-btn'));
    expect(mockCloseCard).toHaveBeenCalled();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('calls closeCard when Escape is pressed', () => {
    mockCloseCard.mockClear();
    render(<CardModal />);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(mockCloseCard).toHaveBeenCalled();
  });

  it('does not dispatch UPDATE_CARD if title is empty', () => {
    mockDispatch.mockClear();
    render(<CardModal />);
    fireEvent.change(screen.getByTestId('modal-title-input'), { target: { value: '   ' } });
    fireEvent.click(screen.getByTestId('modal-save-btn'));
    expect(mockDispatch).not.toHaveBeenCalled();
  });
});
