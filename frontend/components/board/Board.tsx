'use client';

import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core';
import { BoardProvider, useBoardContext } from '@/context/BoardContext';
import { useBoardDnd } from '@/hooks/useBoardDnd';
import Column from '@/components/column/Column';
import CardModal from '@/components/card/CardModal';
import CardGhost from './CardGhost';

function BoardInner() {
  const { state, activeCard } = useBoardContext();
  const { sensors, draggingCard, handleDragStart, handleDragEnd } = useBoardDnd();

  return (
    <>
      <DndContext
        id="board-dnd"
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 p-6 overflow-x-auto min-h-full items-start" data-testid="board">
          {state.map((column) => (
            <Column key={column.id} column={column} />
          ))}
        </div>
        <DragOverlay>
          {draggingCard ? <CardGhost title={draggingCard.title} /> : null}
        </DragOverlay>
      </DndContext>
      {activeCard && <CardModal />}
    </>
  );
}

export default function Board() {
  return (
    <BoardProvider>
      <BoardInner />
    </BoardProvider>
  );
}
