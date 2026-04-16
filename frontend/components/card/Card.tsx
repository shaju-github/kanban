'use client';

import { X } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { CardData } from '@/lib/types';
import { useBoardContext } from '@/context/BoardContext';

interface Props {
  card: CardData;
  columnId: string;
}

export default function Card({ card, columnId }: Props) {
  const { dispatch, openCard } = useBoardContext();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    data: { type: 'card', columnId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();
    dispatch({ type: 'DELETE_CARD', columnId, cardId: card.id });
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative bg-white rounded-lg p-3 shadow-sm border-l-4 border-accent cursor-grab active:cursor-grabbing hover:shadow-md transition-all ${isDragging ? 'opacity-40 shadow-lg' : ''}`}
      onClick={() => openCard(card, columnId)}
      data-testid={`card-${card.id}`}
      {...attributes}
      {...listeners}
    >
      <p className="text-sm font-medium text-gray-800 pr-6 leading-snug">{card.title}</p>
      {card.details && (
        <p className="text-xs text-gray-400 mt-1 truncate">{card.details}</p>
      )}
      <button
        onClick={handleDelete}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all"
        data-testid={`delete-card-${card.id}`}
        aria-label="Delete card"
      >
        <X size={14} />
      </button>
    </div>
  );
}
