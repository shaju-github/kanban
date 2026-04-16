'use client';

import { createContext, useContext, useReducer, useState, type ReactNode } from 'react';
import { boardReducer, type BoardAction } from '@/lib/boardReducer';
import { createInitialBoard } from '@/lib/data';
import type { BoardState, CardData } from '@/lib/types';

interface ActiveCard {
  card: CardData;
  columnId: string;
}

interface BoardContextValue {
  state: BoardState;
  dispatch: React.Dispatch<BoardAction>;
  activeCard: ActiveCard | null;
  openCard: (card: CardData, columnId: string) => void;
  closeCard: () => void;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(boardReducer, undefined, createInitialBoard);
  const [activeCard, setActiveCard] = useState<ActiveCard | null>(null);

  const value: BoardContextValue = {
    state,
    dispatch,
    activeCard,
    openCard: (card, columnId) => setActiveCard({ card, columnId }),
    closeCard: () => setActiveCard(null),
  };

  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
}

export function useBoardContext(): BoardContextValue {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error('useBoardContext must be used within BoardProvider');
  return ctx;
}
