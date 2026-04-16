import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Column from '@/components/column/Column';
import type { ColumnData } from '@/lib/types';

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

const column: ColumnData = {
  id: 'col-1',
  title: 'Backlog',
  cards: [
    { id: 'card-1', title: 'First task', details: '' },
    { id: 'card-2', title: 'Second task', details: 'Some details' },
  ],
};

describe('Column', () => {
  it('renders the column title and all card titles', () => {
    render(<Column column={column} />);
    expect(screen.getByTestId('column-title-col-1')).toHaveTextContent('Backlog');
    expect(screen.getByText('First task')).toBeInTheDocument();
    expect(screen.getByText('Second task')).toBeInTheDocument();
  });

  it('shows the card count badge', () => {
    render(<Column column={column} />);
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('clicking the column title shows an input', () => {
    render(<Column column={column} />);
    fireEvent.click(screen.getByTestId('column-title-col-1'));
    expect(screen.getByTestId('column-title-input-col-1')).toBeInTheDocument();
  });

  it('pressing Enter in the rename input dispatches RENAME_COLUMN', () => {
    render(<Column column={column} />);
    fireEvent.click(screen.getByTestId('column-title-col-1'));
    const input = screen.getByTestId('column-title-input-col-1');
    fireEvent.change(input, { target: { value: 'New name' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(mockDispatch).toHaveBeenCalledWith({
      type: 'RENAME_COLUMN',
      columnId: 'col-1',
      title: 'New name',
    });
  });

  it('pressing Escape cancels rename without dispatching', () => {
    mockDispatch.mockClear();
    render(<Column column={column} />);
    fireEvent.click(screen.getByTestId('column-title-col-1'));
    const input = screen.getByTestId('column-title-input-col-1');
    fireEvent.change(input, { target: { value: 'Cancelled name' } });
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(mockDispatch).not.toHaveBeenCalled();
    expect(screen.queryByTestId('column-title-input-col-1')).not.toBeInTheDocument();
  });
});
