import type { BoardState, CardData } from './types';

export type BoardAction =
  | { type: 'RENAME_COLUMN'; columnId: string; title: string }
  | { type: 'ADD_CARD'; columnId: string; title: string; details: string }
  | { type: 'DELETE_CARD'; columnId: string; cardId: string }
  | { type: 'MOVE_CARD'; fromColumnId: string; toColumnId: string; cardId: string; toIndex: number }
  | { type: 'UPDATE_CARD'; columnId: string; cardId: string; title: string; details: string };

function mapColumn(
  state: BoardState,
  columnId: string,
  update: (cards: CardData[]) => CardData[]
): BoardState {
  return state.map((col) =>
    col.id === columnId ? { ...col, cards: update(col.cards) } : col
  );
}

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'RENAME_COLUMN':
      return state.map((col) =>
        col.id === action.columnId ? { ...col, title: action.title } : col
      );

    case 'ADD_CARD': {
      const newCard: CardData = {
        id: crypto.randomUUID(),
        title: action.title,
        details: action.details,
      };
      return mapColumn(state, action.columnId, (cards) => [...cards, newCard]);
    }

    case 'DELETE_CARD':
      return mapColumn(state, action.columnId, (cards) =>
        cards.filter((c) => c.id !== action.cardId)
      );

    case 'UPDATE_CARD':
      return mapColumn(state, action.columnId, (cards) =>
        cards.map((c) =>
          c.id === action.cardId ? { ...c, title: action.title, details: action.details } : c
        )
      );

    case 'MOVE_CARD': {
      const card = state
        .find((col) => col.id === action.fromColumnId)
        ?.cards.find((c) => c.id === action.cardId);
      if (!card) return state;

      return state.map((col) => {
        const isFrom = col.id === action.fromColumnId;
        const isTo = col.id === action.toColumnId;
        if (!isFrom && !isTo) return col;

        const without = isFrom ? col.cards.filter((c) => c.id !== action.cardId) : col.cards;
        if (!isTo) return { ...col, cards: without };

        const cards = [...without];
        cards.splice(action.toIndex, 0, card);
        return { ...col, cards };
      });
    }
  }
}
