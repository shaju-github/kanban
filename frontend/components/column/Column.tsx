'use client';

import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { ColumnData } from '@/lib/types';
import ColumnHeader from './ColumnHeader';
import Card from '@/components/card/Card';
import AddCardForm from './AddCardForm';

interface Props {
  column: ColumnData;
}

export default function Column({ column }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: 'column', columnId: column.id },
  });

  return (
    <div
      className="flex flex-col w-72 shrink-0 bg-white/60 rounded-2xl p-3 shadow-sm"
      data-testid={`column-${column.id}`}
    >
      <ColumnHeader
        columnId={column.id}
        title={column.title}
        cardCount={column.cards.length}
      />
      <SortableContext items={column.cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`flex flex-col gap-2 flex-1 overflow-y-auto max-h-[calc(100vh-12rem)] min-h-[4rem] rounded-xl transition-colors ${isOver ? 'bg-accent/10' : ''}`}
          data-testid={`column-cards-${column.id}`}
        >
          {column.cards.map((card) => (
            <Card key={card.id} card={card} columnId={column.id} />
          ))}
        </div>
      </SortableContext>
      <AddCardForm columnId={column.id} />
    </div>
  );
}
