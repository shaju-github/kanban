'use client';

import { useState } from 'react';
import {
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import type { CardData } from '@/lib/types';
import { useBoardContext } from '@/context/BoardContext';

export function useBoardDnd() {
  const { state, dispatch } = useBoardContext();
  const [draggingCard, setDraggingCard] = useState<CardData | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  function handleDragStart({ active }: DragStartEvent) {
    if (active.data.current?.type !== 'card') return;
    const card = state.flatMap((col) => col.cards).find((c) => c.id === active.id);
    if (card) setDraggingCard(card);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    setDraggingCard(null);
    if (!over || active.id === over.id) return;

    const fromColumnId = active.data.current?.columnId as string | undefined;
    if (!fromColumnId) return;

    // Drop target is either a column (empty area) or a card (insert at that card's index).
    const isOverColumn = over.data.current?.type === 'column';
    const toColumnId = (isOverColumn ? over.id : over.data.current?.columnId) as string | undefined;
    if (!toColumnId) return;

    const toColumn = state.find((col) => col.id === toColumnId);
    const toIndex = isOverColumn
      ? (toColumn?.cards.length ?? 0)
      : (toColumn?.cards.findIndex((c) => c.id === over.id) ?? 0);

    dispatch({
      type: 'MOVE_CARD',
      fromColumnId,
      toColumnId,
      cardId: active.id as string,
      toIndex,
    });
  }

  return { sensors, draggingCard, handleDragStart, handleDragEnd };
}
