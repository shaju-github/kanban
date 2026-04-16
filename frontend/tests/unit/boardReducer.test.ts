import { describe, it, expect } from 'vitest';
import { boardReducer } from '@/lib/boardReducer';
import type { BoardState } from '@/lib/types';

const baseState: BoardState = [
  {
    id: 'col-1',
    title: 'Backlog',
    cards: [
      { id: 'card-1', title: 'Task one', details: 'Details one' },
      { id: 'card-2', title: 'Task two', details: 'Details two' },
    ],
  },
  {
    id: 'col-2',
    title: 'In Progress',
    cards: [{ id: 'card-3', title: 'Task three', details: 'Details three' }],
  },
];

describe('boardReducer', () => {
  it('RENAME_COLUMN changes the column title', () => {
    const result = boardReducer(baseState, {
      type: 'RENAME_COLUMN',
      columnId: 'col-1',
      title: 'Renamed',
    });
    expect(result[0].title).toBe('Renamed');
    expect(result[1].title).toBe('In Progress');
  });

  it('ADD_CARD appends a new card to the correct column', () => {
    const result = boardReducer(baseState, {
      type: 'ADD_CARD',
      columnId: 'col-2',
      title: 'New card',
      details: 'New details',
    });
    expect(result[1].cards).toHaveLength(2);
    expect(result[1].cards[1].title).toBe('New card');
    expect(result[1].cards[1].details).toBe('New details');
    expect(result[0].cards).toHaveLength(2); // unchanged
  });

  it('DELETE_CARD removes the card from the column', () => {
    const result = boardReducer(baseState, {
      type: 'DELETE_CARD',
      columnId: 'col-1',
      cardId: 'card-1',
    });
    expect(result[0].cards).toHaveLength(1);
    expect(result[0].cards[0].id).toBe('card-2');
  });

  it('MOVE_CARD moves a card to a different column at the correct index', () => {
    const result = boardReducer(baseState, {
      type: 'MOVE_CARD',
      fromColumnId: 'col-1',
      toColumnId: 'col-2',
      cardId: 'card-1',
      toIndex: 0,
    });
    expect(result[0].cards).toHaveLength(1);
    expect(result[0].cards[0].id).toBe('card-2');
    expect(result[1].cards).toHaveLength(2);
    expect(result[1].cards[0].id).toBe('card-1');
    expect(result[1].cards[1].id).toBe('card-3');
  });

  it('MOVE_CARD reorders within the same column', () => {
    const result = boardReducer(baseState, {
      type: 'MOVE_CARD',
      fromColumnId: 'col-1',
      toColumnId: 'col-1',
      cardId: 'card-1',
      toIndex: 1,
    });
    expect(result[0].cards[0].id).toBe('card-2');
    expect(result[0].cards[1].id).toBe('card-1');
  });

  it('UPDATE_CARD changes title and details', () => {
    const result = boardReducer(baseState, {
      type: 'UPDATE_CARD',
      columnId: 'col-1',
      cardId: 'card-2',
      title: 'Updated title',
      details: 'Updated details',
    });
    const updated = result[0].cards.find((c) => c.id === 'card-2');
    expect(updated?.title).toBe('Updated title');
    expect(updated?.details).toBe('Updated details');
  });

  it('returns state unchanged for unknown columns', () => {
    const result = boardReducer(baseState, {
      type: 'DELETE_CARD',
      columnId: 'col-99',
      cardId: 'card-1',
    });
    expect(result).toEqual(baseState);
  });
});
